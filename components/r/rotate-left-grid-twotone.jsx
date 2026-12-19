import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7o4iebcn.css';
import '../../css/e/e4t4bbbpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k7o4iebcn"/><path class="e4t4bbbpp"/></g>`,
		"fallback": "fmicon:rotate-left-grid-twotone",
	});
}

export default Component;
