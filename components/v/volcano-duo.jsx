import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_2odb3jo.css';
import '../../css/h/h2k70yp9k.css';
import '../../css/s/s3gtnacfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e_2odb3jo"/><path class="h2k70yp9k wm-a"/><path class="s3gtnacfn"/></g>`,
		"fallback": "withicons:volcano-duo",
	});
}

export default Component;
