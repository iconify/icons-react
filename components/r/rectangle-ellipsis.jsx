import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r4vyndb6j.css';
import '../../css/b/bk_4t-11u.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/u/ucibssboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="r4vyndb6j"/><path class="bk_4t-11u"/><path class="od2rfnbhy"/><path class="ucibssboj"/></g>`,
		"fallback": "kubai-line:rectangle-ellipsis",
	});
}

export default Component;
