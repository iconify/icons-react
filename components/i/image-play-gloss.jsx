import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/w7pthrbsu.css';
import '../../css/e/et-064cey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="w7pthrbsu wm-k"/><path class="et-064cey wm-s"/></g>`,
		"fallback": "withicons:image-play-gloss",
	});
}

export default Component;
