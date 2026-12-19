import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sq9fmp5ng.css';
import '../../css/f/fkk6l0a8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary sq9fmp5ng"/><path class="fkk6l0a8z primary"/></g>`,
		"fallback": "iconaut:room-voice-isolation-duotone",
	});
}

export default Component;
