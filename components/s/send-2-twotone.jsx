import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2bsnp0yg.css';
import '../../css/s/s68d5sb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y2bsnp0yg"/><path class="s68d5sb2j"/></g>`,
		"fallback": "fmicon:send-2-twotone",
	});
}

export default Component;
