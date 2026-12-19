import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/l/lgoh-6xwk.css';
import '../../css/v/vuqiugxrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="lgoh-6xwk"/><path class="vuqiugxrs"/></g>`,
		"fallback": "fmicon:chart-2",
	});
}

export default Component;
