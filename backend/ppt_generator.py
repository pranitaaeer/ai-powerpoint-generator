
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE


THEMES = {
    "corporate": {
        "background": (23, 37, 84),
        "accent": (59, 130, 246),
        "title": (255, 255, 255),
        "body": (71, 85, 105),
        "surface": (239, 246, 255),
        "subtitle": (191, 219, 254),
    },
    "minimal": {
        "background": (255, 255, 255),
        "accent": (13, 148, 136),
        "title": (17, 24, 39),
        "body": (71, 85, 105),
        "surface": (240, 253, 250),
        "subtitle": (100, 116, 139),
    },
    "dark": {
        "background": (24, 24, 27),
        "accent": (168, 85, 247),
        "title": (255, 255, 255),
        "body": (212, 212, 216),
        "surface": (39, 39, 42),
        "subtitle": (161, 161, 170),
    },
    "elegant": {
        "background": (255, 247, 237),
        "accent": (234, 88, 12),
        "title": (124, 45, 18),
        "body": (120, 53, 15),
        "surface": (255, 237, 213),
        "subtitle": (154, 52, 18),
    },
}


def rgb(color):
    return RGBColor(*color)


def add_text(slide, text, x, y, width, height,
             font_size, color, bold=False,
             alignment=PP_ALIGN.LEFT):

    shape = slide.shapes.add_textbox(
        Inches(x), Inches(y), Inches(width), Inches(height)
    )

    tf = shape.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.05)
    tf.margin_right = Inches(0.05)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    paragraph = tf.paragraphs[0]
    paragraph.text = str(text)
    paragraph.alignment = alignment
    paragraph.font.name = "Aptos"
    paragraph.font.size = Pt(font_size)
    paragraph.font.bold = bold
    paragraph.font.color.rgb = rgb(color)

    return shape


def add_accent(slide, theme):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE,
        Inches(0.8), Inches(2.15),
        Inches(1.2), Inches(0.07)
    )

    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(theme["accent"])
    shape.line.fill.background()


def add_footer(slide, number, theme):
    add_text(
        slide,
        f"AI GENERATED PRESENTATION  |  {number:02d}",
        9.0, 7.0, 3.5, 0.25,
        9, theme["body"],
        alignment=PP_ALIGN.RIGHT
    )


def add_speaker_notes(slide, notes):
    if notes:
        slide.notes_slide.notes_text_frame.text = str(notes)


def create_presentation(data, output_path, theme_name="corporate"):

    if theme_name not in THEMES:
        raise ValueError("Invalid presentation theme")

    theme = THEMES[theme_name]

    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # -------------------------
    # Cover Slide
    # -------------------------

    slide = prs.slides.add_slide(prs.slide_layouts[6])

    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = rgb(theme["background"])

    # Accent decoration
    decoration = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE,
        Inches(0.8), Inches(1.45),
        Inches(1.5), Inches(0.08)
    )
    decoration.fill.solid()
    decoration.fill.fore_color.rgb = rgb(theme["accent"])
    decoration.line.fill.background()

    add_text(
        slide,
        data["presentation_title"],
        0.8, 2.0, 11.5, 1.8,
        38, theme["title"], True
    )

    add_text(
        slide,
        data.get("subtitle", ""),
        0.85, 4.0, 10.5, 0.8,
        20, theme["subtitle"]
    )

    add_text(
        slide,
        "GENERATED WITH AI POWERPOINT GENERATOR",
        0.85, 6.6, 10, 0.35,
        10, theme["subtitle"], True
    )

    add_speaker_notes(
        slide,
        f"Presentation introduction: {data['presentation_title']}"
    )

    # -------------------------
    # Content Slides
    # -------------------------

    for index, item in enumerate(data["slides"], start=1):

        slide = prs.slides.add_slide(prs.slide_layouts[6])

        slide.background.fill.solid()
        slide.background.fill.fore_color.rgb = rgb(theme["background"])

        # Section label
        add_text(
            slide,
            item.get("section", "Presentation").upper(),
            0.85, 0.4, 11.5, 0.45,
            11, theme["accent"], True
        )

        # Slide title
        add_text(
            slide,
            item["title"],
            0.8, 1.0, 11.7, 1.0,
            29, theme["title"], True
        )

        add_accent(slide, theme)

        # Content background panel
        panel = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE,
            Inches(0.8), Inches(2.55),
            Inches(11.7), Inches(3.9)
        )

        panel.fill.solid()
        panel.fill.fore_color.rgb = rgb(theme["surface"])
        panel.line.fill.background()

        # Bullet points
        text_box = slide.shapes.add_textbox(
            Inches(1.2), Inches(2.85),
            Inches(10.9), Inches(3.35)
        )

        tf = text_box.text_frame
        tf.clear()
        tf.word_wrap = True

        bullets = item.get("bullets", [])

        for bullet_index, bullet in enumerate(bullets):

            paragraph = (
                tf.paragraphs[0]
                if bullet_index == 0
                else tf.add_paragraph()
            )

            paragraph.text = str(bullet)
            paragraph.font.name = "Aptos"
            paragraph.font.size = Pt(19)
            paragraph.font.color.rgb = rgb(theme["body"])
            paragraph.space_after = Pt(18)
            paragraph.level = 0

            # Bullet indentation
            paragraph.text = f"•  {bullet}"

        add_footer(slide, index + 1, theme)

        # Speaker notes
        add_speaker_notes(
            slide,
            item.get("speaker_notes", "")
        )

    # Save presentation
    prs.save(output_path)

    return output_path
