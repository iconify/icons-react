import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bpyd80tdz.css';
import '../../css/r/rqqek4big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bpyd80tdz"/><path class="rqqek4big"/></g>`,
		"fallback": "nodo:copy",
	});
}

export default Component;
