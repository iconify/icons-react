import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f9xvl59oo.css';
import '../../css/n/nmiz4nbne.css';
import '../../css/q/qik8460ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f9xvl59oo"/><path class="nmiz4nbne"/><path class="qik8460ao"/></g>`,
		"fallback": "kineticons:crown-filled",
	});
}

export default Component;
