import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x5y3okbyg.css';
import '../../css/q/q9_vrgo9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x5y3okbyg"/><path class="q9_vrgo9j"/>`,
		"fallback": "pikaicons:telegram-duo-solid",
	});
}

export default Component;
