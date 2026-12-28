import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z99ounbqk.css';
import '../../css/w/w98g3q8dw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z99ounbqk"/><path class="w98g3q8dw"/></g>`,
		"fallback": "vadivam:package-question-mark",
	});
}

export default Component;
