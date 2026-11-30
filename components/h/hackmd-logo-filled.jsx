import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/me5tgx6bt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="me5tgx6bt"/>`,
		"fallback": "kineticons:hackmd-logo-filled",
	});
}

export default Component;
