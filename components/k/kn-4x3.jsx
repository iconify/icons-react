import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/byf_k2bxs.css';
import '../../css/n/nulq3bbnm.css';
import '../../css/h/hwbmsebcr.css';
import '../../css/r/rv3vyrb_t.css';
import '../../css/t/t631f2b8j.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="byf_k2bxs"/><path class="nulq3bbnm"/><path class="hwbmsebcr"/><path class="rv3vyrb_t"/><path class="t631f2b8j"/>`,
		"fallback": "flag:kn-4x3",
	});
}

export default Component;
