import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zu8vzvb9l.css';
import '../../css/k/kp_uldr2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zu8vzvb9l"/><path class="kp_uldr2x"/></g>`,
		"fallback": "tabler:circuit-mosfet-p",
	});
}

export default Component;
