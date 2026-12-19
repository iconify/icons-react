import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i-a-vp93f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i-a-vp93f"/>`,
		"fallback": "qingicon:char-letter-f",
	});
}

export default Component;
