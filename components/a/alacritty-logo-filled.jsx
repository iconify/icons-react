import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zp6r0uiye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zp6r0uiye"/>`,
		"fallback": "kineticons:alacritty-logo-filled",
	});
}

export default Component;
