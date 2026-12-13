import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gc8uvo9py.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gc8uvo9py primary"/>`,
		"fallback": "iconaut:trello-duotone",
	});
}

export default Component;
