import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/c/cxg4bin_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="cxg4bin_l"/></g>`,
		"fallback": "kubai-line:chart-line",
	});
}

export default Component;
