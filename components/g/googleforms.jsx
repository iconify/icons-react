import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sbihkp5xy.css';
import '../../css/q/q82htqb_d.css';
import '../../css/e/ejofzirtd.css';
import '../../css/h/hcky6jb3f.css';
import '../../css/h/hnn4z1rxp.css';
import '../../css/d/dfus-7boz.css';
import '../../css/s/s4x-ryblo.css';
import '../../css/v/vh8mhobsa.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path fill="url(#SVGcaPaHe5P)" class="sbihkp5xy"/><path class="q82htqb_d"/><use href="#SVGnaZVVbeJ"/><mask id="SVGm5ezjbiJ" width="128" height="67.2" x="0" y="3.2" maskUnits="userSpaceOnUse" style="mask-type:alpha"><use href="#SVGnaZVVbeJ"/></mask><path fill="url(#SVGy8qI4dUW)" filter="url(#SVG8sC2ybAU)" mask="url(#SVGm5ezjbiJ)" class="sbihkp5xy"/><path class="ejofzirtd"/><defs><linearGradient id="SVGcaPaHe5P" x1="64" x2="64" y1="69.064" y2="129.544" gradientUnits="userSpaceOnUse"><stop class="hcky6jb3f"/><stop offset="1" class="hnn4z1rxp"/></linearGradient><linearGradient id="SVGy8qI4dUW" x1="14.6" x2="14.6" y1="-38.8" y2="98.24" gradientUnits="userSpaceOnUse"><stop offset=".3" class="dfus-7boz"/><stop offset="1" class="s4x-ryblo"/></linearGradient><filter id="SVG8sC2ybAU" width="147.2" height="86.4" x="-9.6" y="48" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur" stdDeviation="4.8"/></filter><path id="SVGnaZVVbeJ" class="vh8mhobsa"/></defs>`,
		"fallback": "devicon:googleforms",
	});
}

export default Component;
