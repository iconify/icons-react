import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y2uq9rm0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y2uq9rm0s"/>`,
		"fallback": "qingicon:char-circle-letter-k",
	});
}

export default Component;
