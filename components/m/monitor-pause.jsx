import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_v823qwi.css';
import '../../css/j/judyhnpup.css';
import '../../css/u/uqf31lbwo.css';
import '../../css/z/z7z2--_-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h_v823qwi"/><path class="judyhnpup"/><path class="uqf31lbwo"/><path class="z7z2--_-z"/></g>`,
		"fallback": "kubai-line:monitor-pause",
	});
}

export default Component;
