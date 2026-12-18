import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="8.5" x2="15.5" y1="10.5" y2="10.5"/><line x1="8.5" x2="15.5" y1="14" y2="14"/><line x1="8.5" x2="12.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:file-text",
	});
}

export default Component;
