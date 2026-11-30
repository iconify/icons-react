import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/etqxr_h9v.css';
import '../../css/b/bti33bblr.css';
import '../../css/u/unpfs1beg.css';
import '../../css/f/fp8he2b6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="etqxr_h9v"/><path class="bti33bblr"/><path class="unpfs1beg"/><path class="fp8he2b6c"/></g>`,
		"fallback": "kubai-line:sticker",
	});
}

export default Component;
