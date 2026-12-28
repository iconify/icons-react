import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/axauzqc5q.css';
import '../../css/b/bkydjub5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="axauzqc5q"/><path class="bkydjub5c"/></g>`,
		"fallback": "vadivam:database-check",
	});
}

export default Component;
