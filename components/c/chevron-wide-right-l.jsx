import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lrum1wywb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lrum1wywb"/>`,
		"fallback": "qingicon:chevron-wide-right-l",
	});
}

export default Component;
