import { body, validationResult } from 'express-validator';

const requiredText = (name, min, max) =>
    body(name)
        .isString()
        .withMessage(`${name} must be text.`)
        .bail()
        .trim()
        .notEmpty()
        .withMessage(`${name} is required.`)
        .bail()
        .isLength({ min, max })
        .withMessage(`${name} must contain ${min}-${max} characters.`);

export const organizationValidation = [
    requiredText('name', 3, 150),
    body('description').isString().bail().trim().notEmpty()
        .withMessage('Description is required.'),
    body('contact_email').isString().bail().trim().isEmail()
        .withMessage('Enter a valid email.').isLength({ max: 255 }),
    body('logo_filename').optional({ values: 'falsy' })
        .isString().bail().trim()
        .custom(value => !value || /^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|svg|webp)$/i.test(value))
        .withMessage('Enter a valid image filename.')
        .isLength({ max: 255 })
];

export const projectValidation = [
    requiredText('title', 3, 150),
    body('description').isString().bail().trim().notEmpty()
        .withMessage('Description is required.'),
    requiredText('location', 1, 180),
    body('project_date').isString().bail().trim()
        .matches(/^\d{4}-\d{2}-\d{2}$/)
        .bail().isISO8601({ strict: true })
        .withMessage('Enter a valid project date.'),
    body('organization_id').isString().bail().trim()
        .isInt({ min: 1, max: 2147483647 })
        .withMessage('Select a valid organization.')
];

export const categoryValidation = [
    requiredText('name', 3, 100)
];

export const assignmentValidation = [
    body('categoryIds').optional()
        .custom(value =>
            (Array.isArray(value) ? value : [value])
                .every(id =>
                    typeof id === 'string' &&
                    /^\d+$/.test(id) &&
                    Number(id) > 0 &&
                    Number(id) <= 2147483647
                )
        )
        .withMessage('Choose valid categories.')
];

export const registrationValidation = [
    requiredText('name', 2, 150),
    body('email').isString().bail().trim()
        .isEmail().bail().isLength({ max: 255 }),
    body('password').isString().bail()
        .isLength({ min: 7 })
        .custom(value => Buffer.byteLength(value) <= 72)
        .withMessage('Password must contain 7 or more characters and at most 72 bytes.')
];

export const loginValidation = [
    body('email').isString().bail().trim()
        .isEmail().bail().isLength({ max: 255 }),
    body('password').isString().bail().notEmpty()
        .custom(value => Buffer.byteLength(value) <= 72)
];

export const formErrors = req =>
    validationResult(req)
        .array({ onlyFirstError: true })
        .map(error => String(error.msg));
