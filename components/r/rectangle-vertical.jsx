import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wl8jz2-2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wl8jz2-2z"/>`,
		"fallback": "kineticons:rectangle-vertical",
	});
}

export default Component;
