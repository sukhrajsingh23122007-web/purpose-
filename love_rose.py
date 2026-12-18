import pygame
import numpy as np
import random
import cv2
import math

pygame.init()

WIDTH, HEIGHT = 900, 900
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Love in Every Language")

clock = pygame.time.Clock()

BLACK = (0, 0, 0)

phrases = [
    "I Love You", "Te Amo", "Je t'aime",
    "Ich liebe dich", "Ti amo", "Seni seviyorum",
    "Ya tebya lyublyu", "Aishiteru",
    "Wo ai ni", "Saranghae", "Main tumse pyar karta hoon",
    "Eu te amo", "Mahal kita", "Kocham cie",
    "Jeg elsker deg", "Nakupenda",
    "Ik hou van jou", "Ani ohev otach",
    "Miluji te", "S'agapo", "Amo-te",
    "Minä rakastan sinua", "T'estimo",
    "Ngiyakuthanda", "Obicham te"
]

pink_colors = [
    (255, 105, 180),
    (255, 130, 190),
    (255, 170, 210),
    (240, 100, 160),
    (255, 190, 220)
]

green_colors = [
    (0, 255, 140),
    (50, 220, 120),
    (100, 255, 170)
]

particles = []

# Generate rose petals
for i in range(5500):

    theta = random.uniform(0, 2 * math.pi)
    r = random.uniform(0, 1)

    boundary = 1.15 + 0.28 * math.cos(7 * theta)

    radius = r * boundary

    x = radius * math.cos(theta)
    z = radius * math.sin(theta)

    y = (
        0.35
        + 0.35 * (1 - r)
        + 0.13 * math.sin(7 * theta + r * 4)
        + random.uniform(-0.04, 0.04)
    )

    particles.append([
        x, y + 1.25, z,
        random.choice(phrases),
        random.choice(pink_colors)
    ])

# Generate rose stem
for i in range(650):

    y = random.uniform(-2.0, 0.35)

    x = 0.035 * math.sin(y * 3)

    z = random.uniform(-0.035, 0.035)

    particles.append([
        x, y, z,
        random.choice(["I Love You", "Te Amo"]),
        random.choice(green_colors)
    ])

# Generate leaves
for side in [-1, 1]:

    for i in range(300):

        t = random.uniform(0, 1)

        x = side * t * 0.85

        y = -0.9 + 0.35 * math.sin(t * math.pi)

        z = 0.15 * math.sin(t * math.pi)

        particles.append([
            x, y, z,
            random.choice(phrases),
            random.choice(green_colors)
        ])

# Pre-render text
font = pygame.font.SysFont("Arial", 9, bold=True)

rendered = []

for p in particles:

    text = font.render(p[3], True, p[4])

    rendered.append((p, text))


def project(x, y, z, angle):

    # Rotate rose
    rx = x * math.cos(angle) - z * math.sin(angle)
    rz = x * math.sin(angle) + z * math.cos(angle)

    distance = 5.5

    scale = 400 / (distance + rz)

    sx = WIDTH / 2 + rx * scale
    sy = HEIGHT / 2 - y * scale

    return sx, sy, scale


running = True
angle = 0

while running:

    clock.tick(30)

    for event in pygame.event.get():

        if event.type == pygame.QUIT:
            running = False

    screen.fill(BLACK)

    angle += 0.008

    visible = []

    for p, text in rendered:

        x, y, z = p[:3]

        sx, sy, scale = project(x, y, z, angle)

        if 0 < sx < WIDTH and 0 < sy < HEIGHT:

            visible.append((scale, sx, sy, text))

    # Draw far particles first
    visible.sort(key=lambda item: item[0])

    for scale, sx, sy, text in visible:

        if scale > 0:

            screen.blit(text, (int(sx), int(sy)))

    pygame.display.flip()

pygame.quit()