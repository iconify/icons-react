import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vg29k98fi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vg29k98fi"/>`,
		"fallback": "qingicon:clipboard-close",
	});
}

export default Component;
