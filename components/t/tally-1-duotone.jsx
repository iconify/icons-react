import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1tvwejhn.css';
import '../../css/r/r3faxubne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j1tvwejhn"/><path class="r3faxubne"/></g>`,
		"fallback": "kineticons:tally-1-duotone",
	});
}

export default Component;
