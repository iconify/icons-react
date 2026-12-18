import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j4iqorxhr.css';
import '../../css/j/j70l0sbsx.css';
import '../../css/r/rpn_ihqbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j4iqorxhr"/><circle class="j70l0sbsx"/><circle class="rpn_ihqbr"/></g>`,
		"fallback": "nodo:lava-lamp",
	});
}

export default Component;
