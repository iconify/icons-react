import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ceg1yfbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ceg1yfbyo"/>`,
		"fallback": "kineticons:git-lfs-logo-filled",
	});
}

export default Component;
