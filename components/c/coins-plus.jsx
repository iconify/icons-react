import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yso-d-bbt.css';
import '../../css/g/g4q8cybkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yso-d-bbt"/><path class="g4q8cybkb"/></g>`,
		"fallback": "nodo:coins-plus",
	});
}

export default Component;
