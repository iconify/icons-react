import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cdpf40b0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cdpf40b0c"/>`,
		"fallback": "kineticons:livekit-logo-filled",
	});
}

export default Component;
