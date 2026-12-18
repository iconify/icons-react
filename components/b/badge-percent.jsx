import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kturno1bb.css';
import '../../css/a/aqdkdqbpg.css';
import '../../css/x/x9-6qe1op.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kturno1bb"/><path class="aqdkdqbpg"/><path class="x9-6qe1op"/></g>`,
		"fallback": "kubai-line:badge-percent",
	});
}

export default Component;
