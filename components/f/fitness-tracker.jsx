import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yctgg2b3e.css';
import '../../css/f/f7ia31bkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yctgg2b3e"/><path class="f7ia31bkm"/></g>`,
		"fallback": "nodo:fitness-tracker",
	});
}

export default Component;
