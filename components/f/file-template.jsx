import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/e/e6fac5qrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="8.5" x2="15.5" y1="10.5" y2="10.5"/><rect class="e6fac5qrj"/><line x1="14.75" x2="16.25" y1="14.25" y2="14.25"/><line x1="14.75" x2="16.25" y1="17.75" y2="17.75"/></g>`,
		"fallback": "nodo:file-template",
	});
}

export default Component;
