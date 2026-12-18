import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cga_cqbkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cga_cqbkp"/><line x1="12.5" x2="17" y1="11.5" y2="7"/><line x1="12.5" x2="4" y1="11.5" y2="20"/></g>`,
		"fallback": "nodo:pitchfork",
	});
}

export default Component;
