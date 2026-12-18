import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/keo5smpta.css';
import '../../css/c/cy-o_gb3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="keo5smpta"/><path class="cy-o_gb3e"/></g>`,
		"fallback": "nodo:regenerate",
	});
}

export default Component;
