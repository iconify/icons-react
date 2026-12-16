import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/afspe5rkf.css';
import '../../css/q/q2-ugu5rd.css';
import '../../css/b/bm9i9kbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="afspe5rkf"/><circle class="q2-ugu5rd wm-s"/><circle class="bm9i9kbrv wm-s"/></g>`,
		"fallback": "withicons:cauldron",
	});
}

export default Component;
