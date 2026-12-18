import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/alspi_bbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="6.5" x2="17" y1="19.5" y2="9"/><path class="alspi_bbv"/><line x1="4" x2="20" y1="4.5" y2="4.5"/></g>`,
		"fallback": "nodo:arrow-up-right-to-line",
	});
}

export default Component;
