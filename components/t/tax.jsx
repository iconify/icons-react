import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/a/auaqjtbor.css';
import '../../css/u/uz8qh10ks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="14.5" x2="9.5" y1="11" y2="17"/><circle class="auaqjtbor"/><circle class="uz8qh10ks"/></g>`,
		"fallback": "nodo:tax",
	});
}

export default Component;
