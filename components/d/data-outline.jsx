import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p408rg66y.css';
import '../../css/e/ectb-yb4v.css';
import '../../css/i/ilb88xftz.css';
import '../../css/r/ri4_xwbnw.css';
import '../../css/q/qcu6sccni.css';
import '../../css/p/p9ihgpbhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p408rg66y"/><path class="ectb-yb4v"/><path class="ilb88xftz"/><path class="ri4_xwbnw"/><path class="qcu6sccni"/><path class="p9ihgpbhj"/></g>`,
		"fallback": "fmicon:data-outline",
	});
}

export default Component;
