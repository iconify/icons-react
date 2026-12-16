import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/aahr44brb.css';
import '../../css/g/gow520b7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="aahr44brb"/><path class="gow520b7c wm-s"/></g>`,
		"fallback": "withicons:image-play-solid",
	});
}

export default Component;
