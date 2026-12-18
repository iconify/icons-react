import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cc3b-fdfh.css';
import '../../css/g/g1mgpswpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cc3b-fdfh"/><line x1="8.5" x2="8.5" y1="16.5" y2="12.5"/><path class="g1mgpswpp"/></g>`,
		"fallback": "nodo:chart-bar-download",
	});
}

export default Component;
