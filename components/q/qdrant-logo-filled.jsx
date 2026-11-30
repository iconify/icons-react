import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/arba93w8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="arba93w8h"/>`,
		"fallback": "kineticons:qdrant-logo-filled",
	});
}

export default Component;
