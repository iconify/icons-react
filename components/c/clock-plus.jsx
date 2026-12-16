import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/f/fhjutjbro.css';
import '../../css/j/jz3_6ebnd.css';
import '../../css/s/sejmvqbwv.css';
import '../../css/j/jvb9xhkqd.css';
import '../../css/u/uo655rvot.css';
import '../../css/c/cfuw6mbot.css';
import '../../css/r/rdgwuhjhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGT62R0cLP" x1="8.99" x2="14.99" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGT62R0cLP)" class="fhjutjbro"/><path class="jz3_6ebnd wm-s"/><path class="sejmvqbwv wm-shine"/><path class="jvb9xhkqd wm-shine"/><path class="uo655rvot wm-shine"/><path class="cfuw6mbot wm-shine"/><path class="rdgwuhjhk wm-shine"/></g>`,
		"fallback": "withicons-utsav:clock-plus",
	});
}

export default Component;
