import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xpoezx2qr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xpoezx2qr"/>`,
		"fallback": "fmicon:html-3-bold",
	});
}

export default Component;
