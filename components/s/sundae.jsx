import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9m9ivbwo.css';
import '../../css/f/f9uc6zb5i.css';
import '../../css/q/q1dqm5g6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e9m9ivbwo"/><line x1="4.5" x2="19.5" y1="12" y2="12"/><path class="f9uc6zb5i"/><circle class="q1dqm5g6j"/></g>`,
		"fallback": "nodo:sundae",
	});
}

export default Component;
