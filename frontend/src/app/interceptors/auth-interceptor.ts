import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const token = inject(Auth).getToken();

    // Attach the token to backend requests
    if (token && req.url.startsWith('https://movievault-d1u0.onrender.com/api/')) {
        req = req.clone({
            setHeaders: {
                Authorization: 'Bearer ' + token
            }
        });
    }

    return next(req);
};