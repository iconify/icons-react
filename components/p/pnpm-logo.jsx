import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwusa2rfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwusa2rfn"/>`,
		"fallback": "kineticons:pnpm-logo",
	});
}

export default Component;
