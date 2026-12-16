"""Juggle counter v1.

Install:  pip install ultralytics opencv-python
Webcam:   python juggle_counter.py
Video:    python juggle_counter.py my_juggling.mp4
Keys:     q = quit, r = reset count
"""
import sys

import cv2
from ultralytics import YOLO

BALL_CLASS = 32  # "sports ball" in the COCO dataset


class JuggleCounter:
    """Counts a touch when the ball stops falling and starts rising."""

    def __init__(self):
        self.count = 0
        self.reset_tracking()

    def reset_tracking(self):
        self.falling = False
        self.extreme = None  # highest or lowest point of the current move

    def update(self, y, size):
        # In images, a bigger y means LOWER on the screen.
        min_move = size * 0.5  # ignore small jitter
        if self.extreme is None:
            self.extreme = y
        elif self.falling:
            if y > self.extreme:
                self.extreme = y
            elif self.extreme - y > min_move:
                self.count += 1
                self.falling, self.extreme = False, y
        else:
            if y < self.extreme:
                self.extreme = y
            elif y - self.extreme > min_move:
                self.falling, self.extreme = True, y
        return self.count


def main():
    source = sys.argv[1] if len(sys.argv) > 1 else 0
    video = cv2.VideoCapture(source)
    if not video.isOpened():
        sys.exit("Could not open the camera or video.")

    model = YOLO("yolov8n.pt")  # downloads automatically the first time
    counter = JuggleCounter()
    missed = 0

    while True:
        ok, frame = video.read()
        if not ok:
            break

        boxes = model(frame, classes=[BALL_CLASS], conf=0.25, verbose=False)[0].boxes
        if len(boxes):
            best = boxes[int(boxes.conf.argmax())]
            x1, y1, x2, y2 = best.xyxy[0].tolist()
            counter.update((y1 + y2) / 2, y2 - y1)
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
