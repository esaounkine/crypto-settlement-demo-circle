WEBHOOK_LOGGER_CONFIG := webhook-logger/wrangler.jsonc

.PHONY: deploy-webhook-logger tail-webhook-logger set-webhook-logger-token

deploy-webhook-logger:
	npx wrangler deploy -c $(WEBHOOK_LOGGER_CONFIG)

# The pretty format cuts nested objects to [Object]; JSON keeps the whole payload.
tail-webhook-logger:
	npx wrangler tail -c $(WEBHOOK_LOGGER_CONFIG) --format json

# GET /events reads the logs back through the Cloudflare API; the token needs
# the Workers Observability Edit permission.
set-webhook-logger-token:
	npx wrangler secret put CLOUDFLARE_API_TOKEN -c $(WEBHOOK_LOGGER_CONFIG)
