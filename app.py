from flask import Flask, request, render_template
from bs4 import BeautifulSoup
import requests
from collections import Counter
from urllib.parse import urlparse, urljoin

app = Flask(__name__)
application = app # our hosting requires application in passenger_wsgi
SUCCESS_STATUS_CODE = 200

def make_request(url):
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.3'}
    response = requests.get(url, headers=headers)
    return response

# Meta Title
def get_meta_title(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # meta etiketlerini bul
            meta_tags = soup.find_all('meta')

            # title etiketini bul
            title_tag = soup.find('title')

            if title_tag:
                # Title içeriğini al
                title_content = title_tag.text.strip()

                # Karakter sayısını kontrol et
                char_count = len(title_content)
                if 30 <= char_count <= 60:
                    return "{}\n<br>{} karakterden oluşmaktadır".format(title_content, char_count)
                elif char_count > 60:
                    return "{}\n<br><br> Meta Title içeriği çok uzun.<br>{} karakterden oluşmaktadır".format(title_content, char_count)
                else:
                    return "{}\n<br><br> Meta Title içeriği çok kısa.<br>{} karakterden oluşmaktadır".format(title_content, char_count)
            else:
                return "Meta Title etiketi yok."
        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Meta Description
def get_meta_description(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # Meta tags bul
            meta_tags = soup.find_all('meta')

            # Description meta tag'ini bul
            meta_description_tag = None
            for tag in meta_tags:
                if 'name' in tag.attrs and tag.attrs['name'].lower() == 'description':
                    meta_description_tag = tag
                    break

            if meta_description_tag:
                # Meta description içeriğini al
                meta_description_content = meta_description_tag.attrs.get('content').strip()

                # Karakter sayısını kontrol et
                char_count = len(meta_description_content)
                if 70 <= char_count <= 155:
                    return "{}\n<br>{} karakterden oluşmaktadır".format(meta_description_content, char_count)
                elif char_count > 155:
                    return "{}\n<br><br> Meta Description içeriği çok uzun.<br>{} karakterden oluşmaktadır".format(meta_description_content, char_count)
                else:
                    return "{}\n<br><br> Meta Description içeriği çok kısa.<br>{} karakterden oluşmaktadır".format(meta_description_content, char_count)
            else:
                return "Meta Description etiketi yok."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Meta Keyword
def get_meta_keyword(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # meta etiketlerini bul
            meta_tags = soup.find_all('meta')

            # keywords meta etiketini bul
            meta_keywords_tag = None
            for tag in meta_tags:
                if 'name' in tag.attrs and tag.attrs['name'].lower() == 'keywords':
                    meta_keywords_tag = tag
                    break

            if meta_keywords_tag:
                return "{}".format(meta_keywords_tag.attrs.get('content').strip())
            else:
                return "Meta Keyword kullanılmıyor."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))
      
# Meta Author
def get_meta_author(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # meta etiketlerini bul
            meta_tags = soup.find_all('meta')

            # yazar bilgisini bul
            author = None
            for tag in meta_tags:
                if 'name' in tag.attrs and tag.attrs['name'].lower() == 'author':
                    author = tag.attrs.get('content')
                    break

            if author:
                return "{}".format(author)
            else:
                return "Meta Author kullanılmıyor."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Meta Robots   
def get_meta_robots(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # meta etiketlerini bul
            meta_tags = soup.find_all('meta')

            # robots meta etiketini bul
            meta_robots_tag = None
            for tag in meta_tags:
                if 'name' in tag.attrs and tag.attrs['name'].lower() == 'robots':
                    meta_robots_tag = tag
                    break

            if meta_robots_tag:
                return "{}".format(meta_robots_tag.attrs.get('content').strip())
            else:
                return "Robots etiketi yok."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Meta Publisher
def get_meta_publisher(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # meta etiketlerini bul
            meta_tags = soup.find_all('meta')

            # yayıncı bilgisini bul
            publisher = None
            for tag in meta_tags:
                if 'name' in tag.attrs and tag.attrs['name'].lower() == 'publisher':
                    publisher = tag.attrs.get('content')
                    break

            if publisher:
                return "{}".format(publisher)
            else:
                return "Meta Publisher etiketi kullanılmıyor."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Twitter Card
def get_twitter_card(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # Twitter Card etiketini bul
            twitter_card_tag = soup.find('meta', {'name': 'twitter:card'})

            if twitter_card_tag:
                twitter_card_content = twitter_card_tag.get('content').strip()
                return f"{twitter_card_content}"
            else:
                return "Twitter Card etiketi yok."

        else:
            return f"Error: Sayfa alınamadı - Durum Kodu: {response.status_code}"
    except Exception as e:
        return f"Error: {str(e)}"

# Facebook Open Graph
def get_facebook_open_graph(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # Facebook Open Graph meta etiketlerini bul
            og_title_tag = soup.find('meta', property='og:title')

            if og_title_tag:
                og_title = og_title_tag.get('content', '').strip()
                return og_title if og_title else "Facebook Open Graph içeriği boş."
            else:
                return "Open Graph etiketi yok."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Meta Charset
def get_meta_charset(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # charset bilgisini içeren meta etiketini bul
            charset_value = None
            charset_tag = soup.find('meta', {'charset': True})

            if charset_tag:
                charset_value = charset_tag['charset']

            if charset_value:
                return "{}".format(charset_value)
            else:
                return "Meta Charset etiketi yok."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Language
def get_language(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # Dil etiketini bul
            lang_tag = soup.find('html').get('lang')

            if lang_tag:
                return "{}".format(lang_tag)
            else:
                return "Dil Etiketi yok."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Internal Links
def get_internal_links(url):
    try:
        response = make_request(url)
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')
            base_url = urlparse(url).scheme + "://" + urlparse(url).hostname

            internal_links = soup.find_all('a', href=True)

            result_internal = {}

            if internal_links:
                for link in internal_links:
                    href = link.get('href')
                    full_url = urljoin(base_url, href)

                    if full_url != url and urlparse(full_url).hostname == urlparse(url).hostname:
                        result_internal[full_url] = result_internal.get(full_url, 0) + 1

                output = ""

                if result_internal:
                    sorted_links = sorted(result_internal.items(), key=lambda x: x[1], reverse=True)[:5]  # Take the top 5 links
                    for href, count in sorted_links:
                        output += "{} - ({} Adet)<br>\n".format(href, count)
                    output += "\n"
                else:
                    output += "İç bağlantı bulunamadı."

                return output.strip()

            else:
                return "İç bağlantı bulunamadı."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# External Links
def get_external_links(url):
    try:
        response = make_request(url)
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            base_url = urlparse(url).scheme + "://" + urlparse(url).hostname

            # nofollow özelliğine sahip linkleri bul
            nofollow_links = soup.find_all('a', {'rel': 'nofollow'})

            result_nofollow = {}

            if nofollow_links:
                for link in nofollow_links:
                    href = link.get('href')
                    full_url = urljoin(base_url, href)

                    if full_url != url:
                        result_nofollow[full_url] = result_nofollow.get(full_url, 0) + 1

                output = ""

                if result_nofollow:
                    output += "Nofollow bağlantılar:<br><br>\n\n"
                    for href, count in result_nofollow.items():
                        output += "{} - ({} Adet)<br>\n".format(href, count)
                    output += "\n"
                else:
                    output += "Nofollow özelliğine sahip bağlantı bulunamadı.<br><br>\n"

                return output.strip()

            else:
                return "Nofollow özelliğine sahip bağlantı bulunamadı."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# URL
def check_url_length(url, prefixes):
    try:
        response = make_request(url)
        prefix_matched = False

        for prefix in prefixes:
            if url.startswith(prefix):
                prefix_matched = True
                # URL'yi domain ve path parçalarına ayır
                parts = url[len(prefix):].split('/')
                
                # Karakter sayısını hesaplamak için sadece domain kısmını göz önünde bulundur
                domain = parts[0]

                # Eğer www. varsa, www.'yi kaldır
                if domain.startswith("www."):
                    domain = domain[4:]

                char_count = len(domain)

                if not domain.startswith("www.") and 4 <= char_count <= 19:
                    return "Domain: {}<br>  Uzunluk: {} karakter<br><br>  Harika URL adresiniz kullanıcı dostu".format(domain, char_count)
                elif char_count < 4:
                    return "Domain: {}<br>  Uzunluk: {} karakter<br><br> URL çok kısa".format(domain, char_count)
                elif char_count > 19:
                    return "Domain: {}<br>  Uzunluk: {} karakter<br><br> URL çok uzun".format(domain, char_count)

        if not prefix_matched:
            return "URL belirtilen öneklerden biriyle başlamıyor."

    except Exception as e:
        return "Error: {}".format(str(e))

# Heading Title
def get_heading_structure(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # heading etiketlerini bul
            heading_tags = soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])

            h1_combined_text = ""  # Tüm H1 etiketlerini birleştirmek için boş bir string
            h2_combined_text = ""  # Tüm H2 etiketlerini birleştirmek için boş bir string
            h3_combined_text = ""  # Tüm H3 etiketlerini birleştirmek için boş bir string
            h4_combined_text = ""  # Tüm H4 etiketlerini birleştirmek için boş bir string
            h5_combined_text = ""  # Tüm H5 etiketlerini birleştirmek için boş bir string
            h6_combined_text = ""  # Tüm H6 etiketlerini birleştirmek için boş bir string

            h1_count = 0  # H1 etiketlerinin sayısını sayan değişken

            if heading_tags:
                result_message = ""
                for index, heading_tag in enumerate(heading_tags, start=1):
                    heading_text = heading_tag.text.strip()
                    if heading_text:
                        if heading_tag.name == 'h1':
                            h1_count += 1
                            h1_combined_text += heading_text + "<br>"
                            if h1_count > 1:
                                raise ValueError("Sayfada birden fazla H1 etiketi bulundu.<br><br>")
                        elif heading_tag.name == 'h2':
                            h2_combined_text += heading_text + "<br>"
                        elif heading_tag.name == 'h3':
                            h3_combined_text += heading_text + "<br>"
                        elif heading_tag.name == 'h4':
                            h4_combined_text += heading_text + "<br>"
                        elif heading_tag.name == 'h5':
                            h5_combined_text += heading_text + "<br>"
                        elif heading_tag.name == 'h6':
                            h6_combined_text += heading_text + " "
                        else:
                            result_message += "{} => {}\n".format(heading_tag.name.upper(), heading_text)
                    else:
                        result_message += "{} => İÇERİK YOK\n".format(heading_tag.name.upper())

                if h1_combined_text:
                    result_message += "{} => {}\n".format('H1', h1_combined_text.strip())
                if h2_combined_text:
                    result_message += "{} => {}\n".format('H2', h2_combined_text.strip())
                if h3_combined_text:
                    result_message += "{} => {}\n".format('H3', h3_combined_text.strip())
                if h4_combined_text:
                    result_message += "{} => {}\n".format('H4', h4_combined_text.strip())
                if h5_combined_text:
                    result_message += "{} => {}\n".format('H5', h5_combined_text.strip())
                if h6_combined_text:
                    result_message += "{} => {}\n".format('H6', h6_combined_text.strip())

                return result_message.replace('\n', '<br>\n')  # Replace newline characters with <br> tags
            else:
                return "Sayfada başlık etiketi bulunamadı."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except ValueError as ve:
        result_message = "Hata: {}".format(str(ve))
        if h1_combined_text:
            result_message += "\nH1 => {}".format(h1_combined_text.strip())
        if h2_combined_text:
            result_message += "\nH2 => {}".format(h2_combined_text.strip())
        if h3_combined_text:
            result_message += "\nH3 => {}".format(h3_combined_text.strip())
        if h4_combined_text:
            result_message += "\nH4 => {}".format(h4_combined_text.strip())
        if h5_combined_text:
            result_message += "\nH5 => {}".format(h5_combined_text.strip())
        if h6_combined_text:
            result_message += "\nH6 => {}".format(h6_combined_text.strip())
        return result_message
    except Exception as e:
        return "Error: {}".format(repr(e))

# Iframe
def get_iframe(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # iframe etiketlerini bul
            iframe_tags = soup.find_all('iframe')

            if iframe_tags:
                return "Sayfa içinde iframe kullanılıyor."
            else:
                return "Sayfa içinde iframe kullanılmıyor."

        else:
            return False, "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return False, "Error: {}".format(str(e))

# Table
def get_table_usage(response, threshold=0):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # Table etiketlerini say
            table_tags = soup.find_all('table')
            table_count = len(table_tags)

            if table_count > threshold:
                return "Sayfada {} adet table etiketi bulunmaktadır. Bu, tarayıcı performansını etkileyebilir.".format(table_count)
            else:
                return "Sayfada {} adet table etiketi bulunmaktadır.".format(table_count)

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Canonical
def get_canonical(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # Canonical etiketini bul
            canonical_tag = soup.find('link', {'rel': 'canonical'})
            canonical_url = canonical_tag.get('href') if canonical_tag else None

            if canonical_url:
                return "{}".format(canonical_url)
            else:
                return "Canonical kullanılmıyor."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Favicon
def get_favicon(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # favicon linkini bul
            favicon_link = soup.find('link', rel='icon') or soup.find('link', rel='shortcut icon')

            if favicon_link:
                return favicon_link.get('href')
            else:
                return "Favicon kullanılmıyor."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Responsive Design
def check_responsive(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # meta etiketlerini bul
            meta_tags = soup.find_all('meta')

            # viewport meta etiketini bul
            viewport_tag = None
            for tag in meta_tags:
                if 'name' in tag.attrs and tag.attrs['name'].lower() == 'viewport':
                    viewport_tag = tag
                    break

            if viewport_tag:
                return "Sayfa responsive tasarıma uygun."
            else:
                return "Sayfa responsive tasarıma uygun değil."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Mobile Compatibility
def mobile_compatible(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # mobile-friendly meta tag check
            mobile_friendly_tag = soup.find('meta', attrs={'name': 'viewport'})
            if mobile_friendly_tag:
                return "Sayfa mobil uyumlu."

            # mobile-friendly CSS class or ID check
            mobile_friendly_classes = ['mobile', 'mobil', 'mobi', 'responsive']
            for class_name in mobile_friendly_classes:
                if soup.find(class_=class_name):
                    return "Sayfa mobil uyumlu."

            return "Sayfa mobil uyumlu değil."

        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Find Images
def images_without_alt(response):
    try:
        # Hata kontrolü - Eğer sayfa başarılı bir şekilde alınmazsa
        if response.status_code == SUCCESS_STATUS_CODE:
            # Sayfanın içeriğini BeautifulSoup ile işle
            soup = BeautifulSoup(response.content, 'html.parser')

            # Alt etiketi olmayan veya boş içeriğe sahip resimleri bul
            images_without_alt_or_empty = soup.find_all('img', alt=lambda x: x is None or x.strip() == '')

            if images_without_alt_or_empty:
                result = [img.get('src') for img in images_without_alt_or_empty]
                return result
            else:
                return "Alt etiketi olmayan görsel bulunamadı."
        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)

    except Exception as e:
        return "Error: {}".format(str(e))

# Links Without Title
def links_without_title(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')
            links = find_links(soup)
            
            links_without_title = [link for link in links if not link.get('title')]
            
            if links_without_title:
                result_message = "Title olmayan linkler bulundu:<br><br>\n"
                for link_info in links_without_title:
                    result_message += "Link: {}\nYazı: {}<br>\n\n".format(link_info['href'], link_info['title'] or "Belirtilmemiş")
            else:
                result_message = "Sayfadaki tüm linklerde title özelliği mevcut."
        else:
            result_message = "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)

    except Exception as e:
        result_message = "Error: {}".format(str(e))
    
    return result_message

def find_links(soup):
    # Sayfadaki tüm linkleri bul
    links = soup.find_all('a')
    
    # Linkleri listele
    link_list = [{'href': link.get('href'), 'title': link.get('title')} for link in links if link.get('href') is not None]
    
    return link_list

# Keyword Analysis
def get_keyword_analysis(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')

            # HTML içeriğinden metin içeriklerini çıkart
            texts = soup.stripped_strings

            # Metin içeriklerini birleştir
            content = ' '.join(texts)

            # Boşluklar ve özel karakterleri temizle
            content = ' '.join(content.split())

            # Anahtar kelimeleri say
            words = content.split()
            word_counter = Counter(words)

            # En çok kullanılan kelimeleri al
            most_common_words = word_counter.most_common(10)

            # Kullanıcıya kelime ve sayıları ayrı ayrı göster
            result_message = ""
            for word, count in most_common_words:
                result_message += f"{word} => {count} adet<br>"

            return result_message
        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# XML Sitemap
def get_xml_sitemap(url):
    try:
        # URL'yi parse et
        parsed_url = urlparse(url)

        # Ana alan adını al
        domain = f"{parsed_url.scheme}://{parsed_url.netloc}"

        # Sitemap index URL'sini oluştur
        sitemap_index_url = f"{domain}/sitemap.xml"

        response = make_request(sitemap_index_url)

        if response.status_code == SUCCESS_STATUS_CODE:
            return f"{sitemap_index_url}"
        else:
            return f"Sitemap bulunamadı - Durum Kodu: {response.status_code}"
    except Exception as e:
        return f"Error: {str(e)}"

# Robots Txt
def check_robots_txt(url):
    try:
        # URL'yi parse et
        parsed_url = urlparse(url)

        # Ana alan adını al
        domain = f"{parsed_url.scheme}://{parsed_url.netloc}"

        # Robots.txt URL'sini oluştur
        robots_txt_url = f"{domain}/robots.txt"

        response = make_request(robots_txt_url)

        if response.status_code == SUCCESS_STATUS_CODE:
            return f"{robots_txt_url}"
        else:
            return f"Robots.txt dosyası bulunamadı - Durum Kodu: {response.status_code}"
    except Exception as e:
        return f"Error: {str(e)}"

# Sayfa Boyutunu Hesapla
def calculate_page_size(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            # Toplam sayfa boyutunu al
            total_page_size = len(response.content)
            return total_page_size
        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# HTML İçeriğinin Metin Boyutunu Hesapla
def calculate_text_size(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            soup = BeautifulSoup(response.text, 'html.parser')
            text = soup.get_text()
            # Metin boyutunu al
            text_size = len(text.encode('utf-8'))
            return text_size
        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# HTML İçeriğinin Metin Oranını Hesapla
def calculate_text_ratio(response):
    try:
        if response.status_code == SUCCESS_STATUS_CODE:
            # HTML içeriğinin boyutunu al
            total_html_length = len(response.text)
            soup = BeautifulSoup(response.text, 'html.parser')
            text_length = len(soup.get_text())
            
            # Metin oranını hesapla
            text_ratio = text_length / total_html_length
            
            return text_ratio
        else:
            return "Error: Sayfa alınamadı - Durum Kodu: {}".format(response.status_code)
    except Exception as e:
        return "Error: {}".format(str(e))

# Girilen URL için bilgileri alma ve kullanıcıya sunma
def calculate_text_page(url):
    try:
        response = make_request(url)
        total_page_size = calculate_page_size(response)
        text_size = calculate_text_size(response)
        text_ratio = calculate_text_ratio(response)
        
        if isinstance(total_page_size, int) and isinstance(text_size, int) and isinstance(text_ratio, float):
            return "Metin Boyutu: {} bytes<br> Toplam HTML Boyutu: {} bytes <br> HTML'ye göre Metin Oranı: {:.2f}%".format(text_size, total_page_size, text_ratio * 100)
        else:
            return total_page_size if isinstance(total_page_size, str) else text_size if isinstance(text_size, str) else text_ratio  # Hata durumunu döndür
    except Exception as e:
        return "Error: {}".format(str(e))


def get_seo_analysis(url):
    try:
        # Eğer protokol belirtilmemişse, varsayılan olarak "https://" ekleyin
        if not urlparse(url).scheme:
            url = "https://" + url

        response = make_request(url)
        soup = BeautifulSoup(response.text, 'html.parser')

        # Meta Title
        meta_title = get_meta_title(response)

        # Meta Description
        meta_description = get_meta_description(response)

        # Meta Keyword
        meta_keyword = get_meta_keyword(response)

        # Meta Author
        meta_author = get_meta_author(response)

        # Meta Robots
        meta_robots = get_meta_robots(response)

        # Meta Publisher
        meta_publisher = get_meta_publisher(response)

        # Twitter Card
        meta_twitter_card = get_twitter_card(response)

        # Facebook Open Graph
        facebook_open_graph = get_facebook_open_graph(response)

        # Meta Charset
        meta_charset = get_meta_charset(response)

        # Language
        language = get_language(response)

        # Internal Links
        internal_links = get_internal_links(url)

        # External Links
        external_links = get_external_links(url)

        # URL
        prefixes = ["http://", "https://", "ftp://"]
        url_length = check_url_length(url,prefixes)

        # Heading Title
        heading_title = get_heading_structure(response)

        # Canonical
        canonical = get_canonical(response)

        # Iframe
        iframe = get_iframe(response)

        # Table
        table = get_table_usage(response)

        # Favicon
        favicon = get_favicon(response)

        # Responsive Design
        responsive_design = check_responsive(response)

        # Mobile Compatible
        mobile = mobile_compatible(response)

        # Images Without Alt
        images_alt = images_without_alt(response)

        # Links Without Title
        links_title = links_without_title(response)

        # Keyword Analysis
        keyword_analysis = get_keyword_analysis(response)

        # XML Sitemap
        xml_sitemap = get_xml_sitemap(url)

        # Robots Txt
        robots_txt = check_robots_txt(url)

        # Text/HTML Ratio
        text_html_size = calculate_text_page(url)

        return {
            'title': meta_title,
            'description': meta_description,
            'keyword': meta_keyword,
            'author': meta_author,
            'robots': meta_robots,
            'publisher': meta_publisher,
            'twitter_card': meta_twitter_card,
            'facebook_open_graph': facebook_open_graph,
            'charset': meta_charset,
            'lang': language,
            'internal_links': internal_links,
            'external_links': external_links,
            'url_length': url_length,
            'heading_title': heading_title,
            'canonical': canonical,
            'iframe': iframe,
            'favicon': favicon,
            'table': table,
            'responsive_design': responsive_design,
            'mobile': mobile,
            'images_alt': images_alt,
            'links_title': links_title,
            'keyword_analysis': keyword_analysis,
            'xml_sitemap': xml_sitemap,
            'robots_txt': robots_txt,
            'text_html_size': text_html_size
        }
    except Exception as e:
        return {'Error': 'Lütfen geçerli bir adres giriniz '.format(str(e))}

@app.route('/', methods=['GET', 'POST'])
def index():
    seo_data = None

    if request.method == 'POST':
        url = request.form['url']
        seo_data = get_seo_analysis(url)

    return render_template('index.html', seo_data=seo_data)

if __name__ == '__main__':
    app.run(debug=True)




