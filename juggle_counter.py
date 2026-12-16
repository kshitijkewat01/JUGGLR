"""Juggle counter v2: only foot, knee and head touches count.

Install:  pip install ultralytics opencv-python
Webcam:   python juggle_counter.py
Video:    python juggle_counter.py my_juggling.mp4
Keys:     q = quit, r = reset count
"""
import math
import sys

import cv2
from ultralytics import YOLO

BALL_CLASS = 32  # "sports ball" in the COCO dataset

# Body point numbers used by the YOLO pose model
ALLOWED = [0, 1, 2, 3, 4, 13, 14, 15, 16]  # head, knees, ankles
HANDS = [9, 10]  # wrists
MAX_REACH = 2.5  # farthest allowed touch, in ball heights (tune this)


def is_legal_touch(ball, size, people):
    """True if a head, knee or ankle is near the ball and closer than any wrist.

    people is a list of people, each a list of 17 (x, y, confidence) points.
    """
    def nearest(ids):
        found = [math.dist(ball, p[i][:2]) for p in people for i in ids if p[i][2] > 0.5]
        return min(found, default=math.inf)

    body = nearest(ALLOWED)
    return body <= size * MAX_REACH and body < nearest(HANDS)


class JuggleCounter:
    """Counts a touch when the ball stops falling and starts rising."""

    def __init__(self):
        self.count = 0
        self.reset_tracking()

    def reset_tracking(self):
        self.falling = False
        self.extreme = None  # highest or lowest point of the current move
        self.legal = False  # was the lowest point near an allowed body part?

    def update(self, y, size, legal=True):
        # In images, a bigger y means LOWER on the screen.
        min_move = size * 0.5  # ignore small jitter
        if self.extreme is None:
            self.extreme = y
        elif self.falling:
            if y > self.extreme:
                self.extreme, self.legal = y, legal
            elif self.extreme - y > min_move:
                if self.legal:
                    self.count += 1
                self.falling, self.extreme = False, y
        else:
            if y < self.extreme:
                self.extreme = y
            elif y - self.extreme > min_move:
                self.falling, self.extreme, self.legal = True, y, legal
        return self.count


def main():
    source = sys.argv[1] if len(sys.argv) > 1 else 0
    video = cv2.VideoCapture(source)
    if not video.isOpened():
        sys.exit("Could not open the camera or video.")

    model = YOLO("yolov8n.pt")  # downloads automatically the first time
    pose_model = YOLO("yolov8n-pose.pt")
    counter = JuggleCounter()
    missed = 0

    while True:
        ok, frame = video.read()
        if not ok:
            break

        boxes = model(frame, classes=[BALL_CLASS], conf=0.25, verbose=False)[0].boxes
        points = pose_model(frame, verbose=False)[0].keypoints.data.tolist()
        if len(boxes):
            best = boxes[int(boxes.conf.argmax())]
            x1, y1, x2, y2 = best.xyxy[0].tolist()
            x, y, size = (x1 + x2) / 2, (y1 + y2) / 2, y2 - y1
            counter.update(y, size, is_legal_touch((x, y), size, points))
            cv2.rectangle(frame, (int(x1), int(y1)), (int(x2), int(y2)), (0, 255, 0), 2)
            missed = 0
        else:
            missed += 1
            if missed > 15:  # ball gone for a while, start tracking fresh
                counter.reset_tracking()

        cv2.putText(frame, f"Juggles: {counter.count}", (20, 50),
                    cv2.FONT_HERSHEY_SIMPLEX, 1.5, (0, 255, 255), 3)
        cv2.imshow("Juggle Counter", frame)

        key = cv2.waitKey(1) & 0xFF
        if key == ord("q"):
            break
        if key == ord("r"):
            counter.count = 0
            counter.reset_tracking()

    print("Total juggles:", counter.count)
    video.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    main()