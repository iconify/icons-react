import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/c9d511bhy.css';
import '../../css/f/fc5dx3bod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="c9d511bhy"/><path class="fc5dx3bod"/></g>`,
		"fallback": "kineticons:line-dot-bottom-vertical-duotone",
	});
}

export default Component;
