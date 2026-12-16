import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/ny-xng3hm.css';
import '../../css/e/e8abbo86j.css';
import '../../css/a/akl3ck8rk.css';
import '../../css/q/qob5y2bin.css';
import '../../css/y/y7yapnbec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ny-xng3hm wm-shadow"/><path class="e8abbo86j"/><path class="akl3ck8rk"/><path class="qob5y2bin"/><path class="y7yapnbec"/></g>`,
		"fallback": "withicons-retro:french-fries",
	});
}

export default Component;
