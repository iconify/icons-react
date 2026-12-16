import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/trp2z-byq.css';
import '../../css/v/vnubhmbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="trp2z-byq"/><path class="vnubhmbeq"/></g>`,
		"fallback": "tabler:circuit-transistor-npn",
	});
}

export default Component;
