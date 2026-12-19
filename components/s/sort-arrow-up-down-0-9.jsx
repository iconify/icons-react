import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/llwrz_bjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="llwrz_bjc"/>`,
		"fallback": "qingicon:sort-arrow-up-down-0-9",
	});
}

export default Component;
