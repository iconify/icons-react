import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ifkkwl_5b.css';
import '../../css/u/us7l1l2jp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ifkkwl_5b"/><path class="us7l1l2jp"/></g>`,
		"fallback": "vadivam:biceps-flexed",
	});
}

export default Component;
