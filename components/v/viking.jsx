import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zepimbbqf.css';
import '../../css/i/i6y1hnwpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zepimbbqf"/><path class="i6y1hnwpa"/></g>`,
		"fallback": "nodo:viking",
	});
}

export default Component;
