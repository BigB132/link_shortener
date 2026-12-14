# Link Shortener

**Shortens Links :D** by simply saving the shortened version and the original URL in a DB (mongodb).
There are also two more settings for shortening:
- **Password**: You can secure the link with a password.
- **Expiry**: You can select how often the link can be opened.
It can also generate QR-Codes with shortened links. This only makes sense if your domain is short. (With the current [railway](https://linkshortener-production-b200f2b3.up.railway.app/) domain it makes no sense tbh)

![Showcase](./showcase.png)  

TODO:
- [x] Password on urls
- [x] View counter
- [x] Expire after x uses
- [x] Better design
- [x] Better ux 
- [x] Better not found page
- [x] QR-Code download button