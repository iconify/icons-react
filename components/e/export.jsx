import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kelyayp_f.css';
import '../../css/r/r63-vzb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kelyayp_f"/><path class="r63-vzb-t"/></g>`,
		"fallback": "kubai-line:export",
	});
}

export default Component;
