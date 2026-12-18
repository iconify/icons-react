import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wqx69xb7r.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/j/jboryub1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wqx69xb7r"/><circle class="k5cuun4bu"/><path class="jboryub1m"/></g>`,
		"fallback": "nodo:pruning-shears",
	});
}

export default Component;
