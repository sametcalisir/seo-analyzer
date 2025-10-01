# SEO Analyzer

A comprehensive, enterprise-grade web application for performing in-depth SEO analysis of websites. This tool provides detailed insights into technical SEO factors, content optimization, and overall website performance to help improve search engine rankings.

### Features

- **URL SEO Analysis:** Analyzes the SEO status of any website
- **Meta Tag Analysis:** Title, description, keyword, author, robots analyses
- **Content Analysis:** Heading structure, content quality check
- **Link Analysis:** Detailed examination of internal and external links
- **SEO Score:** Automatic SEO score calculation and visualization
- **Responsive Design:** Interface compatible with all devices
- **Social Media Tags:** Open Graph and Twitter Card analysis

### Tech Stack

- **Backend:** Python Flask
- **Frontend:** HTML, CSS, JavaScript, Bootstrap

## Project Structure

```text
seo-analyzer/
│
├── app.py
├── requirements.txt
├── .gitignore
├── apache-configuration.txt
├── LICENSE
├── README.md
│
├── static/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── captcha.js
│   │   ├── meta_title.js
│   │   ├── meta_description.js
│   │   ├── meta_keyword.js
│   │   ├── meta_author.js
│   │   ├── meta_robots.js
│   │   ├── meta_publisher.js
│   │   ├── twitter_card.js
│   │   ├── facebook_open_graph.js
│   │   ├── url.js
│   │   ├── heading_title.js
│   │   ├── iframe.js
│   │   ├── table.js
│   │   ├── favicon.js
│   │   ├── responsive_design.js
│   │   ├── mobile_compatible.js
│   │   ├── images_without_alt.js
│   │   ├── links_without_title.js
│   │   ├── information.js
│   │   ├── xml_sitemap.js
│   │   ├── robots_txt.js
│   │   ├── point.js
│   │   └── error.js
│   └── images/
│       ├── Digitaleksper-logo.png
│       ├── seo-analizi-nedir.webp
│       ├── seo-analizi-nasil-yapilir.jpeg
│       └── sss.webp
│
└── templates/
    └── index.html
```

## Getting Started

### Requirements

- Python 3.8 or higher
- pip (Python package manager)

### Step-by-Step Installation

To get the project up and running on your local machine, follow these steps:

1. Clone the repository:

```bash
git clone https://github.com/sametcalisir/seo-analyzer.git
cd seo-analyzer
```

2. Create virtual environment:

```bash
pip install virtualenv
python -m venv .venv
```

3. Activate virtual environment:

```bash
# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate
```

4. Install required packages:

```bash
pip install -r requirements.txt
```

5. Start the application:

```bash
python app.py --debug
```

Go to `http://127.0.0.1:5000` in your browser.

## Development

### Running in Debug Mode

```bash
python app.py --debug
```

### Adding New Features

1. Activate the virtual environment
2. Add necessary packages
3. Update the `requirements.txt` file:

```bash
pip freeze > requirements.txt
```

4. Deactivate the virtual environment when finished:

```bash
deactivate
```

## License

This project is licensed under the MIT license. See the [LICENSE](https://github.com/sametcalisir/seo-analyzer/blob/main/LICENSE) file for details.
