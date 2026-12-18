import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lu03ppbuo.css';
import '../../css/j/jhajdy5bb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lu03ppbuo"/><path class="jhajdy5bb"/>`,
		"fallback": "pikaicons:twitter-duo-solid",
	});
}

export default Component;
