import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rhkb2ib7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rhkb2ib7s"/>`,
		"fallback": "qingicon:char-square-letter-y",
	});
}

export default Component;
