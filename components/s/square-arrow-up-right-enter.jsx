import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aey04o5og.css';
import '../../css/v/vt4j89-pc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aey04o5og"/><path class="vt4j89-pc"/></g>`,
		"fallback": "vadivam:square-arrow-up-right-enter",
	});
}

export default Component;
