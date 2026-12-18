import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_o5tndbi.css';
import '../../css/m/mz9k5829f.css';
import '../../css/n/nf-9ffrfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p_o5tndbi"/><rect class="mz9k5829f"/><path class="nf-9ffrfu"/></g>`,
		"fallback": "nodo:olive-oil",
	});
}

export default Component;
