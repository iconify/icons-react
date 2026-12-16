import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/b_o35o1ht.css';
import '../../css/v/v9-7gcbgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="b_o35o1ht wm-k"/><path class="v9-7gcbgj wm-s"/></g>`,
		"fallback": "withicons:git-pull-request-closed-gloss",
	});
}

export default Component;
