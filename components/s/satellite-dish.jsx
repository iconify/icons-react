import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/chn0r34gv.css';
import '../../css/l/ljye92bid.css';
import '../../css/e/els9bbcbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="chn0r34gv"/><line x1="11" x2="14.5" y1="10" y2="6.5"/><circle class="ljye92bid"/><path class="els9bbcbk"/></g>`,
		"fallback": "nodo:satellite-dish",
	});
}

export default Component;
