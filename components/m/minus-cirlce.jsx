import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncjh8b-x.css';
import '../../css/v/vub-3rnjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncjh8b-x"/><path class="vub-3rnjk"/></g>`,
		"fallback": "fmicon:minus-cirlce",
	});
}

export default Component;
