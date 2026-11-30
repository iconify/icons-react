import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tgn5xqf1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tgn5xqf1o"/>`,
		"fallback": "kineticons:letter-u",
	});
}

export default Component;
