import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/shj8-67ph.css';
import '../../css/f/fnfi0yiwp.css';
import '../../css/s/sw4v-vbpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="shj8-67ph"/><path class="fnfi0yiwp"/><path class="sw4v-vbpa"/></g>`,
		"fallback": "fmicon:more-2-broken",
	});
}

export default Component;
