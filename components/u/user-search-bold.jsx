import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/erz6j-nfi.css';
import '../../css/d/da7jw014m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="erz6j-nfi"/><path class="da7jw014m"/></g>`,
		"fallback": "fmicon:user-search-bold",
	});
}

export default Component;
