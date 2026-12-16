import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sj1rhmb8g.css';
import '../../css/u/uq15oihif.css';
import '../../css/r/rn9at4brp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sj1rhmb8g"/><path class="uq15oihif"/><path class="rn9at4brp wm-a"/></g>`,
		"fallback": "withicons:mic-2-duo",
	});
}

export default Component;
