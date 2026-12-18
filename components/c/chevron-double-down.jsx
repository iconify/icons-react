import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iptc9_bmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iptc9_bmn"/>`,
		"fallback": "nodo:chevron-double-down",
	});
}

export default Component;
