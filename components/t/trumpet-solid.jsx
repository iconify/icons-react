import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/yr07kziob.css';
import '../../css/r/r3sdlvber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="yr07kziob"/><path class="r3sdlvber wm-a"/></g>`,
		"fallback": "withicons:trumpet-solid",
	});
}

export default Component;
