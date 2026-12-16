import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wa4w5sb9n.css';
import '../../css/i/ii87fccdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wa4w5sb9n wm-k"/><path class="ii87fccdd wm-k"/></g>`,
		"fallback": "withicons:bamboo-duo",
	});
}

export default Component;
