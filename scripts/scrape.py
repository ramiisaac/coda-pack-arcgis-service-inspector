import requests
from typing import Dict, List
from bs4 import BeautifulSoup
import json

def find_gis_services(city_or_county_name: str) -> List[str]:
    query: str = f"{city_or_county_name} GIS REST services site:.gov"
    search_url: str = f"https://www.google.com/search?q={query}"
    headers: Dict[str, str] = {'User-Agent': 'Mozilla/5.0'}
    response = requests.get(search_url, headers=headers)
    soup = BeautifulSoup(response.text, 'html.parser')

    links: List[str] = []
    for link in soup.find_all('a', href=True):
        if 'arcgis' in link['href'] or 'data' in link['href']:
            links.append(link['href'])
    return links

with open('data/cities.json', 'r') as f:
    cities_data = json.load(f)

with open('data/county_codes.json', 'r') as f:
    counties_data = json.load(f)

cities: List[str] = [city[0] for city in cities_data['data']]
counties: List[str] = [county['CountyName'] for county in counties_data.values() if isinstance(county, dict)]


results: Dict[str, List[str]] = {}
for place in cities + counties:
    results[place] = find_gis_services(place)

for place, urls in results.items():
    print(f"{place}: {urls}")
