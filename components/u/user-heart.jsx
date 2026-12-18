import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rmac9ubez.css';
import '../../css/c/cix0hzb7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rmac9ubez"/><path class="cix0hzb7b"/></g>`,
		"fallback": "biskit:user-heart",
	});
}

export default Component;
