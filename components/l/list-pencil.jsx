import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fur2-8bks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fur2-8bks"/>`,
		"fallback": "qingicon:list-pencil",
	});
}

export default Component;
