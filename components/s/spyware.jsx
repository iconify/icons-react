import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rhsnjabos.css';
import '../../css/h/h_tsn8bxt.css';
import '../../css/o/oe2ro4b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rhsnjabos"/><circle class="h_tsn8bxt"/><path class="oe2ro4b6v"/></g>`,
		"fallback": "nodo:spyware",
	});
}

export default Component;
