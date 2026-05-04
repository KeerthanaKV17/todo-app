// import React from 'react';
// import { QueryClientProvider } from '@tanstack/react-query';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
// import { Toaster } from 'react-hot-toast';
// import { queryClient } from './api/queryClient';
// import { ThemeProvider } from './context/ThemeContext';
// import { FiltersProvider } from './context/FiltersContext';
// import { UndoRedoProvider } from './context/UndoRedoContext';
// import Sidebar from './components/layout/Sidebar';
// import AppPage from './pages/AppPage';
// import './index.css';

// export default function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <ThemeProvider>
//         <UndoRedoProvider>
//           <FiltersProvider>
//             <div className="app-shell">
//               <Sidebar />
//               <AppPage />
//             </div>
//             <Toaster
//               position="bottom-right"
//               toastOptions={{
//                 style: {
//                   background: 'var(--bg-card)',
//                   color: 'var(--text)',
//                   border: '1px solid var(--border)',
//                   borderRadius: '8px',
//                   fontSize: '13px',
//                   fontFamily: 'var(--font-sans)',
//                 },
//               }}
//             />
//           </FiltersProvider>
//         </UndoRedoProvider>
//       </ThemeProvider>
//       <ReactQueryDevtools initialIsOpen={false} />
//     </QueryClientProvider>
//   );
// }





import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { queryClient } from './api/queryClient';
import { ThemeProvider } from './context/ThemeContext';
import { FiltersProvider } from './context/FiltersContext';
import { UndoRedoProvider } from './context/UndoRedoContext';
import Sidebar from './components/layout/Sidebar';
import AppPage from './pages/AppPage';
import './index.css';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <UndoRedoProvider>
          <FiltersProvider>
            <div className="app-shell">
              <Sidebar />
              <AppPage />
            </div>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: 'var(--bg-card)',
                  color: 'var(--text)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontFamily: 'var(--font-sans)',
                },
              }}
            />
          </FiltersProvider>
        </UndoRedoProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}