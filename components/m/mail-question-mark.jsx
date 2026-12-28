import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nw6wnc-2h.css';
import '../../css/i/i1c3v3bii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nw6wnc-2h"/><path class="i1c3v3bii"/></g>`,
		"fallback": "vadivam:mail-question-mark",
	});
}

export default Component;
