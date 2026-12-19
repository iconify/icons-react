import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ymps5-bbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ymps5-bbx"/>`,
		"fallback": "qingicon:search-check",
	});
}

export default Component;
