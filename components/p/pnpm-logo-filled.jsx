import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cp8_s9bsh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cp8_s9bsh"/>`,
		"fallback": "kineticons:pnpm-logo-filled",
	});
}

export default Component;
