import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9_0_lq5t.css';
import '../../css/y/y49yrbbtf.css';
import '../../css/q/q6ur-_b6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c9_0_lq5t"/><path class="y49yrbbtf"/><path class="q6ur-_b6b"/></g>`,
		"fallback": "nodo:refresh-alert",
	});
}

export default Component;
