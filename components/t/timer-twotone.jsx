import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p8rjzy8ws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p8rjzy8ws"/>`,
		"fallback": "fmicon:timer-twotone",
	});
}

export default Component;
