import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/saxjk4b3u.css';

const viewBox = {"width":108.44,"height":193.85};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="saxjk4b3u"/>`,
		"fallback": "thesvg-color:parola",
	});
}

export default Component;
