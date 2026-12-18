import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/n/noi-m-bnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="8.5" x2="11" y1="8.5" y2="8.5"/><line x1="8.5" x2="15.5" y1="12" y2="12"/><path class="noi-m-bnp"/></g>`,
		"fallback": "nodo:contract",
	});
}

export default Component;
