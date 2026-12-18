import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/laqhzhfci.css';
import '../../css/h/hfqhpkbsv.css';
import '../../css/l/ltnvobcrk.css';
import '../../css/g/g4h0dg6wv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="laqhzhfci"/><rect class="hfqhpkbsv"/><rect class="ltnvobcrk"/><rect class="g4h0dg6wv"/></g>`,
		"fallback": "nodo:dock",
	});
}

export default Component;
