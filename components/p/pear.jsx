import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/upp5qcc-x.css';
import '../../css/d/dg-k6wblj.css';
import '../../css/d/d8ja6ibnr.css';
import '../../css/z/z632l2b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="upp5qcc-x wm-shadow"/><path class="dg-k6wblj wm-shadow"/><path class="d8ja6ibnr"/><path class="z632l2b4j"/></g>`,
		"fallback": "withicons-brutal:pear",
	});
}

export default Component;
