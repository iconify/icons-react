import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/m/m51fszrgw.css';
import '../../css/l/l4manjb2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m-c6nlbiz"/><path class="m51fszrgw"/><path class="l4manjb2w"/></g>`,
		"fallback": "fmicon:home-trend-down",
	});
}

export default Component;
