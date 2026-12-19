import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rohwt5b_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rohwt5b_k"/>`,
		"fallback": "qingicon:user-heart",
	});
}

export default Component;
