import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tsv31b6tn.css';
import '../../css/h/ha0-68tak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tsv31b6tn"/><path class="ha0-68tak"/></g>`,
		"fallback": "kubai-line:chevron-first",
	});
}

export default Component;
