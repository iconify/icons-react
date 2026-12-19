import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xplz4rdsn.css';
import '../../css/y/yxs9_yb7w.css';
import '../../css/y/yl87k0qcl.css';
import '../../css/x/x7lwqpmhr.css';
import '../../css/k/kzkkxnpnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xplz4rdsn"/><path class="yxs9_yb7w"/><path class="yl87k0qcl"/><path class="x7lwqpmhr"/><path class="kzkkxnpnr"/></g>`,
		"fallback": "fmicon:lock-2-bulk",
	});
}

export default Component;
