import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e0lpaqbrq.css';
import '../../css/t/t4qbeccxe.css';
import '../../css/e/enkbw2bag.css';
import '../../css/n/n_6ff7kly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e0lpaqbrq"/><path class="t4qbeccxe"/><path class="enkbw2bag"/><path class="n_6ff7kly"/></g>`,
		"fallback": "kineticons:redo-2-duotone",
	});
}

export default Component;
