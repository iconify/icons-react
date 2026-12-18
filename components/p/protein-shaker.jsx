import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jbaxwsbqn.css';
import '../../css/f/fv0piaciw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jbaxwsbqn"/><path class="fv0piaciw"/><line x1="9.75" x2="12" y1="12.5" y2="12.5"/><line x1="9.75" x2="12" y1="16" y2="16"/></g>`,
		"fallback": "nodo:protein-shaker",
	});
}

export default Component;
