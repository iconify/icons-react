import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e4ks6_b_j.css';
import '../../css/w/wkftd0uqs.css';
import '../../css/x/x6bt-suih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e4ks6_b_j"/><path class="wkftd0uqs"/><path class="x6bt-suih"/></g>`,
		"fallback": "kubai-line:banknotes",
	});
}

export default Component;
