import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/k8-36cb1c.css';
import '../../css/r/regedebgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="k8-36cb1c wm-k"/><path class="regedebgt wm-a"/></g>`,
		"fallback": "withicons:list-video-gloss",
	});
}

export default Component;
