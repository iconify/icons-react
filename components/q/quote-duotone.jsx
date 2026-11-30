import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dc3o8mbeg.css';
import '../../css/t/t9b6xhf-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dc3o8mbeg"/><path class="t9b6xhf-d"/><path class="dc3o8mbeg"/><path class="t9b6xhf-d"/></g>`,
		"fallback": "kineticons:quote-duotone",
	});
}

export default Component;
