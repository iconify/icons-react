import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iheb-ybeb.css';
import '../../css/s/sii53yb0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iheb-ybeb"/><path class="sii53yb0v"/>`,
		"fallback": "pikaicons:mic-on-duo-solid",
	});
}

export default Component;
