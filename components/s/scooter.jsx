import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oz2is3b7q.css';
import '../../css/f/ff5_ldb1o.css';
import '../../css/e/eir31t39z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oz2is3b7q"/><path class="ff5_ldb1o"/><path class="eir31t39z"/></g>`,
		"fallback": "kubai-line:scooter",
	});
}

export default Component;
