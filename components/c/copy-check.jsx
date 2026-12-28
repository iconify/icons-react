import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r-p_m6hoh.css';
import '../../css/k/kamvw0vwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r-p_m6hoh"/><path class="kamvw0vwq"/></g>`,
		"fallback": "vadivam:copy-check",
	});
}

export default Component;
