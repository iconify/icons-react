import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/znsi440oj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="znsi440oj"/>`,
		"fallback": "kineticons:android-logo",
	});
}

export default Component;
