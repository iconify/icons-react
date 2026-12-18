import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/e/eb9px4bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="12" x2="12" y1="10.5" y2="17"/><path class="eb9px4bhv"/></g>`,
		"fallback": "nodo:file-download",
	});
}

export default Component;
