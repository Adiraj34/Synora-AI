from app.utils.token import verify_access_token

token = input("Paste JWT token: ").strip()

payload = verify_access_token(token)

print("PAYLOAD:")
print(payload)
