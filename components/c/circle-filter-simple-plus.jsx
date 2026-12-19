import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f7s7ddc6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f7s7ddc6a"/>`,
		"fallback": "qingicon:circle-filter-simple-plus",
	});
}

export default Component;
