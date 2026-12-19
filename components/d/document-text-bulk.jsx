import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a467w8ixf.css';
import '../../css/w/w7yr7nbkq.css';
import '../../css/p/pvnqdrbuj.css';
import '../../css/z/zkamn1bnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a467w8ixf"/><path class="w7yr7nbkq"/><path class="pvnqdrbuj"/><path class="zkamn1bnl"/></g>`,
		"fallback": "fmicon:document-text-bulk",
	});
}

export default Component;
