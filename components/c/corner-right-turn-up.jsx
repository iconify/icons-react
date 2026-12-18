import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ozb58ap5g.css';
import '../../css/i/ibspyw09w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ozb58ap5g"/><path class="ibspyw09w"/></g>`,
		"fallback": "nodo:corner-right-turn-up",
	});
}

export default Component;
