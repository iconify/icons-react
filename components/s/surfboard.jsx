import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l08ar1jkh.css';
import '../../css/a/aqux63bfc.css';
import '../../css/w/w8g8bi9lt.css';
import '../../css/f/fgazg3bwi.css';
import '../../css/x/xrdhponal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l08ar1jkh wm-k"/><path class="aqux63bfc wm-k"/><path class="w8g8bi9lt wm-k"/><path class="fgazg3bwi wm-shine"/><path class="wm-a xrdhponal"/></g>`,
		"fallback": "withicons-anime:surfboard",
	});
}

export default Component;
