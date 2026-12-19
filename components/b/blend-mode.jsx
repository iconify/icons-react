import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i7e98sgcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i7e98sgcp"/>`,
		"fallback": "qingicon:blend-mode",
	});
}

export default Component;
