import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bp6idu03e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bp6idu03e"/>`,
		"fallback": "kineticons:qwik-logo-filled",
	});
}

export default Component;
