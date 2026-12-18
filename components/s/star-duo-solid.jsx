import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hedzpvb0v.css';
import '../../css/o/obtflc9ou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hedzpvb0v"/><path class="obtflc9ou"/>`,
		"fallback": "pikaicons:star-duo-solid",
	});
}

export default Component;
