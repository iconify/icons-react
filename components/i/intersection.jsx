import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q3vf_9b2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q3vf_9b2e"/><line x1="12" x2="12" y1="2.75" y2="4.75"/><line x1="12" x2="12" y1="19.25" y2="21.25"/><line x1="2.75" x2="4.75" y1="12" y2="12"/><line x1="19.25" x2="21.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:intersection",
	});
}

export default Component;
