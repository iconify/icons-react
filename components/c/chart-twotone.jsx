import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qp9pfip5e.css';
import '../../css/s/slqszrbsp.css';
import '../../css/m/m19wn1bmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qp9pfip5e"/><path class="slqszrbsp"/><path class="m19wn1bmk"/></g>`,
		"fallback": "fmicon:chart-twotone",
	});
}

export default Component;
