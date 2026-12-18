import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gcx49cb_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gcx49cb_n"/>`,
		"fallback": "nodo:monitor-download",
	});
}

export default Component;
