import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l8pqsacur.css';
import '../../css/c/cw0ud5-ex.css';
import '../../css/s/sjxa5ybne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l8pqsacur"/><path class="cw0ud5-ex"/><path class="sjxa5ybne"/></g>`,
		"fallback": "kubai-line:arrow-down-a-z",
	});
}

export default Component;
