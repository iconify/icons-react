import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/j0m5h4i8l.css';
import '../../css/c/ca41k3b-d.css';
import '../../css/c/cda95ce2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="j0m5h4i8l"/><path class="ca41k3b-d wm-a"/><path class="cda95ce2k wm-s"/></g>`,
		"fallback": "withicons:screen-share-off-solid",
	});
}

export default Component;
