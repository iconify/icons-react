import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oz2is3b7q.css';
import '../../css/f/ff5_ldb1o.css';
import '../../css/h/hysv3zbjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oz2is3b7q"/><path class="ff5_ldb1o"/><path class="hysv3zbjm"/></g>`,
		"fallback": "kubai-line:bicycle",
	});
}

export default Component;
