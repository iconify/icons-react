import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuenogdrb.css';
import '../../css/n/n-two9b5v.css';
import '../../css/w/wn7jacbnq.css';
import '../../css/p/p4064rbbv.css';
import '../../css/j/jhx4wccmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iuenogdrb"/><path class="n-two9b5v"/><path class="wn7jacbnq"/><path class="p4064rbbv"/><path class="jhx4wccmt"/></g>`,
		"fallback": "biskit:black-hole",
	});
}

export default Component;
