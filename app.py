# Both libraries are imported and used (reachable). Static input only.
import yaml
import requests

print(yaml.safe_load("name: zd-test"))
print(requests.Session().headers.get("User-Agent"))
