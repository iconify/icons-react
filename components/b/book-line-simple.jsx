import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7mfl7sho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7mfl7sho"/>`,
		"fallback": "qingicon:book-line-simple",
	});
}

export default Component;
