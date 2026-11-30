import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bdfd9dg7i.css';
import '../../css/r/r5fopmbfr.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bdfd9dg7i"/><path class="r5fopmbfr"/><path class="c48ahdn6d"/><path class="wy_67ibjc"/></g>`,
		"fallback": "kubai-line:invoice-check",
	});
}

export default Component;
