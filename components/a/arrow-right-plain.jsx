import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z8g2jgblp.css';
import '../../css/h/hvtlqcc0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z8g2jgblp"/><path class="hvtlqcc0b"/></g>`,
		"fallback": "kineticons:arrow-right-plain",
	});
}

export default Component;
