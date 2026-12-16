import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/t/tiukonbjc.css';
import '../../css/x/x1jl5n0kr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGypxuvbtk" x1="9" x2="15" y1="2.74" y2="21.26" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGypxuvbtk)" class="tiukonbjc"/><path class="wm-shine x1jl5n0kr"/></g>`,
		"fallback": "withicons-utsav:snowboard",
	});
}

export default Component;
