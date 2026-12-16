import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/y/ywo7nvbzx.css';
import '../../css/d/ddyf9d2ql.css';
import '../../css/o/oo0kuirax.css';
import '../../css/j/j-d1_9bgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGpkzvtPmD" x1="9" x2="15" y1="7.57" y2="20.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGpkzvtPmD)" class="ywo7nvbzx"/><path class="ddyf9d2ql wm-shine"/><path class="oo0kuirax wm-shine"/><path class="j-d1_9bgx wm-shine"/></g>`,
		"fallback": "withicons-utsav:taco",
	});
}

export default Component;
