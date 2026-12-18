import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q32fc-b8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q32fc-b8r"/>`,
		"fallback": "kubai-line:corner-right-down",
	});
}

export default Component;
