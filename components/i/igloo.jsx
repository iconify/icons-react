import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t38k7ac-u.css';
import '../../css/e/e5bxljbsz.css';
import '../../css/r/rdvty1bjf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t38k7ac-u"/><path class="e5bxljbsz"/><path class="rdvty1bjf"/></g>`,
		"fallback": "kubai-duotone:igloo",
	});
}

export default Component;
