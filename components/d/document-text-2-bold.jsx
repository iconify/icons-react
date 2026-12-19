import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/esbyap29m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="esbyap29m"/>`,
		"fallback": "fmicon:document-text-2-bold",
	});
}

export default Component;
