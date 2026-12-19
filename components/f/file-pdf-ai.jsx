import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ix2od4b_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ix2od4b_r"/>`,
		"fallback": "qingicon:file-pdf-ai",
	});
}

export default Component;
