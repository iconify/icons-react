import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ien58-5fd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ien58-5fd"/>`,
		"fallback": "qingicon:circle-chevron-right-line",
	});
}

export default Component;
