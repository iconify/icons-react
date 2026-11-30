import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q7ua5h3aj.css';
import '../../css/b/bw7i2cb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q7ua5h3aj"/><path class="bw7i2cb1d"/><path class="q7ua5h3aj"/></g>`,
		"fallback": "kineticons:video-duotone",
	});
}

export default Component;
