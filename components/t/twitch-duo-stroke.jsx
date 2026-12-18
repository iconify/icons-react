import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yylawtbwu.css';
import '../../css/v/v5vgnjb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yylawtbwu"/><path class="v5vgnjb7c"/>`,
		"fallback": "pikaicons:twitch-duo-stroke",
	});
}

export default Component;
