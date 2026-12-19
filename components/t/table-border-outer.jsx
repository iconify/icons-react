import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wuvvwfb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wuvvwfb6d"/>`,
		"fallback": "qingicon:table-border-outer",
	});
}

export default Component;
