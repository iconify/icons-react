import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kca7nyaro.css';
import '../../css/p/pya8ewbrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kca7nyaro"/><path class="pya8ewbrw"/></g>`,
		"fallback": "nodo:whisk",
	});
}

export default Component;
