import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jn6wsno5k.css';
import '../../css/x/xx5k5rbbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jn6wsno5k"/><path class="xx5k5rbbl"/></g>`,
		"fallback": "nodo:menstruation",
	});
}

export default Component;
