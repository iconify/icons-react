import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k80-8wbrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="13" y1="5" y2="11"/><line x1="3.5" x2="13" y1="12" y2="12"/><line x1="3.5" x2="13" y1="19" y2="13"/><circle class="k80-8wbrh"/></g>`,
		"fallback": "nodo:arrows-converge",
	});
}

export default Component;
