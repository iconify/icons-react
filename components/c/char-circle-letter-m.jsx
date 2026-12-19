import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r921r1-0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r921r1-0u"/>`,
		"fallback": "qingicon:char-circle-letter-m",
	});
}

export default Component;
