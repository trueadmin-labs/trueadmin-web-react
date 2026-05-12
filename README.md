# TrueAdmin Web React

React adapters and type bindings for TrueAdmin web packages.

This package is intentionally small. It adds React render types on top of `@trueadmin/web-core` without depending on Ant Design or application runtime config.

It is shared React glue, not an admin UI package. Admin layout, menu, RBAC UI, CRUD pages, and business components stay in the admin template or future admin-specific packages.

## Exports

- `@trueadmin/web-react/i18n`
- `@trueadmin/web-react/error`

Use this package when framework-neutral `@trueadmin/web-core` types need to be narrowed to React render values.
