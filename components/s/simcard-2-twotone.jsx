import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-w8v-bfx.css';
import '../../css/q/qjoidvjix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j-w8v-bfx"/><path class="qjoidvjix"/></g>`,
		"fallback": "fmicon:simcard-2-twotone",
	});
}

export default Component;
