import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tguqotcqi.css';
import '../../css/y/yiaroubit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tguqotcqi"/><path class="yiaroubit"/></g>`,
		"fallback": "kineticons:brackets",
	});
}

export default Component;
