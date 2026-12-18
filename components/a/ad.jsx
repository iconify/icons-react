import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/k/kphzc2v8l.css';
import '../../css/v/v8dmqr8tj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><path class="kphzc2v8l"/><line x1="6.75" x2="10.25" y1="13" y2="13"/><path class="v8dmqr8tj"/></g>`,
		"fallback": "nodo:ad",
	});
}

export default Component;
