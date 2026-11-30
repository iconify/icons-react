import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eisa2cb9u.css';
import '../../css/v/vr0uqccao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eisa2cb9u"/><path class="vr0uqccao"/></g>`,
		"fallback": "kineticons:plane-landing",
	});
}

export default Component;
