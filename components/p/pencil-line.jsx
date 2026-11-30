import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s2k16nkrc.css';
import '../../css/j/j53h3ghmo.css';
import '../../css/q/q_fcx3o1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s2k16nkrc"/><path class="j53h3ghmo"/><path class="q_fcx3o1b"/></g>`,
		"fallback": "kubai-line:pencil-line",
	});
}

export default Component;
