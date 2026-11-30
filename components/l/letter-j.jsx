import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jssy2ih5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jssy2ih5l"/>`,
		"fallback": "kineticons:letter-j",
	});
}

export default Component;
