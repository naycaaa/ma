// import { ButtonHTMLAttributes } from 'react';

// export default function PrimaryButton({
//     className = '',
//     disabled,
//     children,
//     ...props
// }: ButtonHTMLAttributes<HTMLButtonElement>) {
//     return (
//         <button
//             {...props}
//             className={
//                 `inline-flex items-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition duration-150 ease-in-out hover:bg-gray-700 focus:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:bg-gray-900 dark:bg-gray-200 dark:text-gray-800 dark:hover:bg-white dark:focus:bg-white dark:focus:ring-offset-gray-800 dark:active:bg-gray-300 ${
//                     disabled && 'opacity-25'
//                 } ` + className
//             }
//             disabled={disabled}
//         >
//             {children}
//         </button>
//     );
// }

import React from 'react';

// export default function PrimaryButton({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
//   return (
//     <button
//       {...props}
//       className={`transition ease-in-out duration-150 ${props.className}`}
//     >
//       {children}
//     </button>
//   );
// }

export default function PrimaryButton({ children, className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={
        'inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition ease-in-out duration-150 ' +
        className
      }
    >
      {children}
    </button>
  )}
