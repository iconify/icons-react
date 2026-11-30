import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j2lpmtb_w.css';
import '../../css/c/ckn81171o.css';
import '../../css/t/thrx9bb-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j2lpmtb_w"/><path class="ckn81171o"/><path class="thrx9bb-r"/></g>`,
		"fallback": "kubai-line:walker",
	});
}

export default Component;
