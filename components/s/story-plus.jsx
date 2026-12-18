import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jys-4_vyg.css';
import '../../css/y/yukx6eb0d.css';
import '../../css/p/pf9lljb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jys-4_vyg"/><circle class="yukx6eb0d"/><path class="pf9lljb4z"/></g>`,
		"fallback": "nodo:story-plus",
	});
}

export default Component;
