import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xyzu3lmdw.css';
import '../../css/c/cysjg0b3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xyzu3lmdw"/><path class="cysjg0b3s"/></g>`,
		"fallback": "nodo:chart-chord",
	});
}

export default Component;
