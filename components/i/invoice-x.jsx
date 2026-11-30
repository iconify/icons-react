import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xf714lf8e.css';
import '../../css/r/r5fopmbfr.css';
import '../../css/e/e34hcdh0i.css';
import '../../css/v/v1uugz1ug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xf714lf8e"/><path class="r5fopmbfr"/><path class="e34hcdh0i"/><path class="v1uugz1ug"/></g>`,
		"fallback": "kubai-line:invoice-x",
	});
}

export default Component;
