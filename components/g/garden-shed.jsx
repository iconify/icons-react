import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uf6n-6btr.css';
import '../../css/w/wb_q9u39m.css';
import '../../css/z/z3jvvvbvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uf6n-6btr"/><path class="wb_q9u39m"/><circle class="z3jvvvbvf"/></g>`,
		"fallback": "nodo:garden-shed",
	});
}

export default Component;
