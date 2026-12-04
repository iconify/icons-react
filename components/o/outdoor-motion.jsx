import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iul5815ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iul5815ev"/>`,
		"fallback": "cbi:outdoor-motion",
	});
}

export default Component;
