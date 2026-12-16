# Juggle Counter

A camera that counts football juggling touches, so you don't have to.

> **Status:** version 1, early stage. The counting logic has been checked on simulated bounces only. It has not yet been tested with a real camera, video or ball.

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

Press `q` to quit or `r` to reset the count. The model file `yolov8n.pt` downloads on the first run.

## How it works

1. OpenCV reads frames from the webcam or video.
2. A pretrained YOLOv8n model looks for the ball (COCO "sports ball" class).
3. The program follows the ball's height. A touch is counted when the ball changes from falling to rising.
4. Movements smaller than half the ball's height are ignored as jitter.
5. If the ball is missing for more than 15 frames, tracking restarts and the count is kept.

## Known limits

- Ground bounces and hand catches count as juggles.
- Fast, blurred balls may not be detected.
- A second ball in view can confuse it.
- A moving camera can cause wrong counts.
- Thresholds are not tuned.

## Roadmap

- [ ] Get ball detection working on a real camera
- [ ] Add pose detection so only foot, knee and head touches count
- [ ] Save the best score and show a progress chart
- [ ] Make a phone-friendly app
