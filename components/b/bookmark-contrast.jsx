import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/klfgjtrik.css';
import '../../css/k/kk5le_bns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="klfgjtrik"/><path class="kk5le_bns"/>`,
		"fallback": "pikaicons:bookmark-contrast",
	});
}

export default Component;
