import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/ga2y8mbrc.css';
import '../../css/t/t_ev7s-sv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)" filter="url(#SVGNc1nfUQw)"><path class="ga2y8mbrc"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath><filter id="SVGNc1nfUQw" width="26.122" height="21.437" x="-1.061" y=".939" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset/><feGaussianBlur stdDeviation="2.031"/><feComposite in2="hardAlpha" operator="out"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/><feBlend in2="BackgroundImageFix" result="effect1_dropShadow_453_133"/><feBlend in="SourceGraphic" in2="effect1_dropShadow_453_133" result="shape"/></filter></defs></g>`,
		"fallback": "token:ape",
	});
}

export default Component;
