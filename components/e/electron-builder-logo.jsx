import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ka2ibypcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ka2ibypcb"/>`,
		"fallback": "kineticons:electron-builder-logo",
	});
}

export default Component;
