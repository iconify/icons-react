import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t4fug8b_f.css';
import '../../css/j/j9cbnlb9z.css';
import '../../css/w/w57r108ow.css';
import '../../css/t/t7jkkobcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t4fug8b_f"/><path class="j9cbnlb9z"/><path class="w57r108ow"/><path class="t7jkkobcq"/></g>`,
		"fallback": "kubai-line:radio",
	});
}

export default Component;
