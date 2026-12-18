import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/atkrmdy9c.css';
import '../../css/g/gh8bk1b1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="atkrmdy9c"/><path class="gh8bk1b1k"/>`,
		"fallback": "pikaicons:log-in-right-duo-stroke",
	});
}

export default Component;
