import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wgtbctbpp.css';
import '../../css/i/ip0-63mpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wgtbctbpp"/><path class="ip0-63mpr"/></g>`,
		"fallback": "nodo:clover",
	});
}

export default Component;
