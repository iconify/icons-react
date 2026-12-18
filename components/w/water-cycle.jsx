import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkgbk7bzx.css';
import '../../css/q/qta37rrou.css';
import '../../css/o/opto_1bnm.css';
import '../../css/b/bd3z6hbgn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkgbk7bzx"/><path class="qta37rrou"/><path class="opto_1bnm"/><path class="bd3z6hbgn"/></g>`,
		"fallback": "nodo:water-cycle",
	});
}

export default Component;
