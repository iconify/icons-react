import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kxjyci0gy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kxjyci0gy"/>`,
		"fallback": "withicons:lamp-floor-gloss",
	});
}

export default Component;
