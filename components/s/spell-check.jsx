import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gssk2cbkc.css';
import '../../css/r/r9mhq_t8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gssk2cbkc"/><path class="r9mhq_t8f"/></g>`,
		"fallback": "kubai-line:spell-check",
	});
}

export default Component;
