import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a40bwbw3p.css';
import '../../css/b/bncsz9t9e.css';
import '../../css/f/frju6nbuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="3.5" y2="3.5"/><path class="a40bwbw3p"/><circle class="bncsz9t9e"/><line x1="12" x2="12" y1="3.5" y2="13.5"/><path class="frju6nbuq"/></g>`,
		"fallback": "nodo:pendulum",
	});
}

export default Component;
