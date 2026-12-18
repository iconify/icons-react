import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xucfwivwo.css';
import '../../css/k/klw3s7bbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xucfwivwo"/><path class="klw3s7bbx"/></g>`,
		"fallback": "nodo:package-return-check",
	});
}

export default Component;
