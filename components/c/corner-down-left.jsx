import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vxh-ftnjv.css';
import '../../css/t/t95wvvbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vxh-ftnjv"/><path class="t95wvvbrq"/></g>`,
		"fallback": "nodo:corner-down-left",
	});
}

export default Component;
