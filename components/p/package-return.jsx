import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pqbsb6bgb.css';
import '../../css/x/xnvl7567v.css';
import '../../css/o/ohwsefxhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pqbsb6bgb"/><path class="xnvl7567v"/><path class="ohwsefxhi"/></g>`,
		"fallback": "nodo:package-return",
	});
}

export default Component;
