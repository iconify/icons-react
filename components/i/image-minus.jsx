import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/h/hh0zqpbvw.css';
import '../../css/b/bnfvhgb9b.css';
import '../../css/d/dvlmbkbva.css';
import '../../css/g/g2dd1wbrm.css';
import '../../css/e/ew0nggbtd.css';
import '../../css/r/rcrxlbb2b.css';
import '../../css/t/tz6wlrjgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGPpW2Cbkh" x1="9" x2="15" y1="4" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGPpW2Cbkh)" class="hh0zqpbvw wm-k"/><path class="bnfvhgb9b wm-shine"/><path class="dvlmbkbva wm-shine"/><path class="g2dd1wbrm wm-a"/><path class="ew0nggbtd wm-a"/><path class="rcrxlbb2b wm-shine"/><path class="tz6wlrjgu wm-s"/></g>`,
		"fallback": "withicons-utsav:image-minus",
	});
}

export default Component;
