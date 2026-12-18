import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e_ejxdbfn.css';
import '../../css/d/d6yjlkb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e_ejxdbfn"/><path class="d6yjlkb1n"/></g>`,
		"fallback": "nodo:scalpel",
	});
}

export default Component;
