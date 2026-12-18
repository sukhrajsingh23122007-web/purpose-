
import os
import math
import numpy as np
import imageio.v2 as imageio

from PIL import Image, ImageDraw, ImageFilter

# VIDEO SETTINGS
WIDTH = 720
HEIGHT = 1280
FPS = 30
DURATION = 8
TOTAL_FRAMES = FPS * DURATION

OUTPUT = os.path.join("assets", "intro.mp4")
os.makedirs("assets", exist_ok=True)

CENTER_X = WIDTH // 2
CENTER_Y = HEIGHT // 2

# HEART SHAPE
def heart_point(t):
    x = 16 * math.sin(t) ** 3
    y = (
        13 * math.cos(t)
        - 5 * math.cos(2 * t)
        - 2 * math.cos(3 * t)
        - math.cos(4 * t)
    )

    scale = 19
    return (
        CENTER_X + x * scale,
        CENTER_Y - y * scale
    )

# INFINITY SHAPE
def infinity_point(t):
    a = 135
    denominator = 1 + math.sin(t) ** 2

    x = a * math.cos(t) / denominator
    y = a * math.sin(t) * math.cos(t) / denominator

    return CENTER_X + x, CENTER_Y - y

# GLOW DOT
def glowing_dot(layer, x, y, radius, color):
    draw = ImageDraw.Draw(layer)
    draw.ellipse(
        (x-radius, y-radius, x+radius, y+radius),
        fill=color
    )

# VIDEO CREATION
print("Creating Heart + Infinity animation...")

writer = imageio.get_writer(
    OUTPUT,
    fps=FPS,
    codec="libx264",
    quality=8,
    macro_block_size=1,
    pixelformat="yuv420p"
)

try:
    for frame in range(TOTAL_FRAMES):

        progress = frame / TOTAL_FRAMES
        time_value = frame / FPS

        # BLACK BACKGROUND
        base = Image.new(
            "RGB",
            (WIDTH, HEIGHT),
            (0, 0, 0)
        )

        glow = Image.new(
            "RGBA",
            (WIDTH, HEIGHT),
            (0, 0, 0, 0)
        )

        bright = Image.new(
            "RGBA",
            (WIDTH, HEIGHT),
            (0, 0, 0, 0)
        )

        # HEART PARTICLES
        heart_draw = ImageDraw.Draw(bright)

        heart_points = [
            heart_point(i * 2 * math.pi / 600)
            for i in range(600)
        ]

        # Heart formation animation
        reveal = min(1.0, max(0, progress * 2.5))

        visible_count = int(len(heart_points) * reveal)

        for i, (x, y) in enumerate(heart_points[:visible_count]):
            pulse = 1 + 0.25 * math.sin(
                time_value * 4 + i * 0.08
            )

            radius = 2.2 * pulse

            glowing_dot(
                glow,
                x, y,
                radius * 4,
                (255, 0, 45, 100)
            )

            glowing_dot(
                bright,
                x, y,
                radius,
                (255, 25, 75, 255)
            )

        # INFINITY ANIMATION
        if progress > 0.20:

            infinity_draw = ImageDraw.Draw(bright)

            infinity_progress = min(
                1,
                (progress - 0.20) / 0.25
            )

            total_steps = 400
            visible_steps = int(
                total_steps * infinity_progress
            )

            infinity_points = [
                infinity_point(
                    i * 2 * math.pi / total_steps
                )
                for i in range(visible_steps)
            ]

            if len(infinity_points) > 1:

                glow_draw = ImageDraw.Draw(glow)
                glow_draw.line(
                    infinity_points,
                    fill=(255, 255, 255, 130),
                    width=16
                )

                infinity_draw.line(
                    infinity_points,
                    fill=(255, 255, 255, 245),
                    width=4
                )

            # Moving bright point
            moving_t = time_value * 2.2

            mx, my = infinity_point(moving_t)

            glowing_dot(
                glow,
                mx, my,
                16,
                (255, 255, 255, 150)
            )

            glowing_dot(
                bright,
                mx, my,
                5,
                (255, 255, 255, 255)
            )

        # SOFT GLOW
        glow = glow.filter(
            ImageFilter.GaussianBlur(22)
        )

        # COMPOSITE
        base = Image.alpha_composite(
            base.convert("RGBA"),
            glow
        )

        base = Image.alpha_composite(
            base,
            bright
        )

        # SPARKLES
        sparkle_layer = Image.new(
            "RGBA",
            (WIDTH, HEIGHT),
            (0, 0, 0, 0)
        )

        sparkle_draw = ImageDraw.Draw(sparkle_layer)

        for i in range(30):
            sx = (
                80 + (i * 137 + frame * 2) % (WIDTH - 160)
            )

            sy = (
                100 + (i * 211 + frame * 3) % (HEIGHT - 200)
            )

            alpha = int(
                100 + 100 * abs(
                    math.sin(time_value * 2 + i)
                )
            )

            sparkle_draw.ellipse(
                (sx, sy, sx+2, sy+2),
                fill=(255, 120, 160, alpha)
            )

        base = Image.alpha_composite(
            base,
            sparkle_layer
        )

        # SAVE FRAME
        frame_array = np.array(
            base.convert("RGB")
        )

        writer.append_data(frame_array)

        if frame % 30 == 0:
            print(
                f"Rendering: {frame}/{TOTAL_FRAMES}"
            )

finally:
    writer.close()

print("\nINTRO VIDEO CREATED SUCCESSFULLY!")
print("Location:", OUTPUT)

