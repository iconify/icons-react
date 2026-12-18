import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/onk8rbczs.css';
import '../../css/f/f0gndqbat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="onk8rbczs"/><path class="f0gndqbat"/></g>`,
		"fallback": "nodo:flammable",
	});
}

export default Component;
