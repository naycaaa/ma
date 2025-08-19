// import { InputHTMLAttributes } from 'react';

// export default function Checkbox({
//     className = '',
//     ...props
// }: InputHTMLAttributes<HTMLInputElement>) {
//     return (
//         <input
//             {...props}
//             type="checkbox"
//             className={
//                 'rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-indigo-600 dark:focus:ring-offset-gray-800 ' +
//                 className
//             }
//         />
//     );
// }
 
import React from 'react';

// interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

// export default function Checkbox({ ...props }: CheckboxProps) {
//   return (
//     <input
//       type="checkbox"
//       className="rounded border-gray-300 text-teal-600 shadow-sm focus:ring-teal-500"
//       {...props}
//     />
//   );
// }

export default function Checkbox({ name, checked, onChange }: { name: string; checked?: boolean; onChange?: React.ChangeEventHandler<HTMLInputElement> }) {
  return (
    <input
      type="checkbox"
      name={name}
      checked={checked}
      onChange={onChange}
      className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
    />
  );
}


