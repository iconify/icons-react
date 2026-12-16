import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yvvjueilh.css';
import '../../css/o/obqaajbai.css';
import '../../css/w/wjwcjzb_s.css';
import '../../css/y/yc77vrbwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow yvvjueilh"/><path class="obqaajbai wm-shadow"/><path class="wjwcjzb_s"/><path class="yc77vrbwf"/></g>`,
		"fallback": "withicons-brutal:avatar-bunny",
	});
}

export default Component;
