import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flm0oduji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="flm0oduji"/>`,
		"fallback": "qingicon:char-square-letter-z",
	});
}

export default Component;
