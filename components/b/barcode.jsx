import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/telnpufym.css';
import '../../css/b/bm3k7objy.css';
import '../../css/q/qfg7-rbec.css';
import '../../css/m/mbkq-n7jr.css';
import '../../css/a/a5aer64-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="telnpufym"/><path class="bm3k7objy"/><path class="qfg7-rbec"/><path class="mbkq-n7jr"/><path class="a5aer64-y"/></g>`,
		"fallback": "kubai-line:barcode",
	});
}

export default Component;
