import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/abzv4i3wl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="abzv4i3wl"/>`,
		"fallback": "kineticons:sigma",
	});
}

export default Component;
