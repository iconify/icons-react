import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f__8w9cby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f__8w9cby"/>`,
		"fallback": "qingicon:box-open-plus",
	});
}

export default Component;
