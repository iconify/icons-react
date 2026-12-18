import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rt51woiwa.css';
import '../../css/f/f2uvsz-le.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rt51woiwa"/><path class="f2uvsz-le"/></g>`,
		"fallback": "nodo:stretching",
	});
}

export default Component;
