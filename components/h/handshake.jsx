import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q5ehyvbhp.css';
import '../../css/a/ae25ep3ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q5ehyvbhp"/><path class="ae25ep3ih"/></g>`,
		"fallback": "vadivam:handshake",
	});
}

export default Component;
