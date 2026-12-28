import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvuekd-xd.css';
import '../../css/i/izm7a_b7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvuekd-xd"/><path class="izm7a_b7w"/></g>`,
		"fallback": "vadivam:file-question-mark",
	});
}

export default Component;
