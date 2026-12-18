import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wu-5twb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wu-5twb6l"/>`,
		"fallback": "pikaicons:database",
	});
}

export default Component;
