import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kv4-e1b2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kv4-e1b2i"/>`,
		"fallback": "kineticons:cursor-logo-filled",
	});
}

export default Component;
