import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ix4-lmmbz.css';
import '../../css/u/us1c4ob9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ix4-lmmbz"/><path class="us1c4ob9s"/>`,
		"fallback": "pikaicons:discord-duo-solid",
	});
}

export default Component;
