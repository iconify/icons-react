import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pnwa8jb4c.css';
import '../../css/f/fgx90ws5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="20" x2="14" y1="4" y2="10"/><path class="pnwa8jb4c"/><line x1="4" x2="10" y1="20" y2="14"/><path class="fgx90ws5d"/></g>`,
		"fallback": "nodo:arrows-collapse",
	});
}

export default Component;
