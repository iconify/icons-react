import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_0rv6brs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_0rv6brs"/>`,
		"fallback": "qingicon:path-dot-to-dot",
	});
}

export default Component;
