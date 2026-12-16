import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/z_2ln0bid.css';
import '../../css/q/q-kaxebnh.css';
import '../../css/j/j91zegboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k z_2ln0bid"/><path class="q-kaxebnh wm-k"/><path class="j91zegboj wm-k"/></g>`,
		"fallback": "withicons:person-cycling-gloss",
	});
}

export default Component;
