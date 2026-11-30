import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/azq-dstfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="azq-dstfn"/>`,
		"fallback": "kineticons:svgjs-logo-filled",
	});
}

export default Component;
