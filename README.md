# Juggle Counter

A camera that counts football juggling touches, so you don't have to.

> **Status:** version 2, early stage. The counting logic has been checked on simulated bounces only. It has not yet been tested with a real camera, video or ball.

## Setup

You need Python 3.

```bash
pip install -r requirements.txt
```

## Usage

```bash
python juggle_counter.py                  # webcam
python juggle_counter.py my_juggling.mp4  # video file
```

Press `q` to quit or `r` to reset the count. The model files `yolov8n.pt` and `yolov8n-pose.pt` download on the first run.

## How it works

1. OpenCV reads frames from the webcam or video.
2. A pretrained YOLOv8n model looks for the ball (COCO "sports ball" class).
3. The program follows the ball's height. A bounce is when the ball changes from falling to rising.
   It counts only if a YOLOv8n pose model finds a head, knee or ankle near the ball, closer than either wrist.
4. Movements smaller than half the ball's height are ignored as jitter.
5. If the ball is missing for more than 15 frames, tracking restarts and the count is kept.

## Known limits

- Hand and ground rejection is approximate: it uses wrists and ankles, not actual contact.
- Fast, blurred balls may not be detected.
- A second ball in view can confuse it.
- A moving camera can cause wrong counts.
- Thresholds are not tuned.

