import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gyup-xbtl.css';
import '../../css/n/n92k96lyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gyup-xbtl"/><path class="gyup-xbtl"/><path class="n92k96lyl"/></g>`,
		"fallback": "kineticons:laptop-duotone",
	});
}

export default Component;
