import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/loq_zpb4n.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/k/kh6tu1bzl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="loq_zpb4n"/><path class="n4kvwgnll"/><path class="kh6tu1bzl"/></g>`,
		"fallback": "fmicon:maximize-5-bulk",
	});
}

export default Component;
