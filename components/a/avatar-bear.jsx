import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u1va4mphv.css';
import '../../css/l/lzhy30rix.css';
import '../../css/u/ukz-16w4u.css';
import '../../css/k/k5id7bctt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="u1va4mphv wm-shadow"/><path class="lzhy30rix wm-shadow"/><path class="ukz-16w4u"/><path class="k5id7bctt"/></g>`,
		"fallback": "withicons-brutal:avatar-bear",
	});
}

export default Component;
