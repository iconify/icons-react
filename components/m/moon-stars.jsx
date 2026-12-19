import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mko4882fh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mko4882fh"/>`,
		"fallback": "qingicon:moon-stars",
	});
}

export default Component;
