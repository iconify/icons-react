import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/axgn0fbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="axgn0fbjd"/>`,
		"fallback": "qingicon:table-row-column",
	});
}

export default Component;
