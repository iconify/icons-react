import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qpq17lb-s.css';
import '../../css/e/ew_zgcu0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qpq17lb-s"/><path class="ew_zgcu0w"/></g>`,
		"fallback": "vadivam:database-arrow-down",
	});
}

export default Component;
