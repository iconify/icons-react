import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ij2j5639i.css';
import '../../css/o/o9p5r7b4c.css';
import '../../css/y/y6zqgypnh.css';
import '../../css/m/mtditlbed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ij2j5639i"/><path class="o9p5r7b4c"/><path class="y6zqgypnh"/><path class="mtditlbed"/></g>`,
		"fallback": "biskit:user-remove-2",
	});
}

export default Component;
