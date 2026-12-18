import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qdmg18blz.css';
import '../../css/x/xl3lukbrf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qdmg18blz"/><line x1="8" x2="8" y1="12.5" y2="20.75"/><path class="xl3lukbrf"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:school-off",
	});
}

export default Component;
