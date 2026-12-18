import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gj2xwacft.css';
import '../../css/d/dx06t346e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gj2xwacft"/><path class="dx06t346e"/></g>`,
		"fallback": "nodo:nachos",
	});
}

export default Component;
