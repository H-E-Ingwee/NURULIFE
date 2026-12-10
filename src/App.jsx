import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LegacyPage from './LegacyPage';
import home from './generated/index';
import about from './generated/about';
import productions from './generated/productions';
import fellowship from './generated/fellowship';
import services from './generated/services';
import blog from './generated/blog';
import contact from './generated/contact';
import donations from './generated/donations';
import nuru from './generated/nuru';

const pages=[['/',home],['/about',about],['/productions',productions],['/fellowship',fellowship],['/services',services],['/blog',blog],['/contact',contact],['/donations',donations],['/nuru',nuru]];
export default function App(){return <BrowserRouter><Routes>{pages.map(([path,page])=><Route key={path} path={path} element={<LegacyPage page={page}/>}/>)}<Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>}
