import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e2rziqojw.css';
import '../../css/g/gh9uqgkmi.css';
import '../../css/h/hrb-b9b3w.css';
import '../../css/k/kd54qy6kn.css';
import '../../css/x/x7tp7-tfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="e2rziqojw wm-shadow"/><path class="gh9uqgkmi wm-shadow"/><path class="hrb-b9b3w"/><path class="kd54qy6kn"/><path class="x7tp7-tfs"/></g>`,
		"fallback": "withicons-brutal:dumbbell",
	});
}

export default Component;
