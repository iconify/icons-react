import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/egilk-bwl.css';
import '../../css/p/pghfspw6u.css';
import '../../css/a/at63mo13c.css';
import '../../css/l/lczvtsbnr.css';
import '../../css/s/sby6i2b3l.css';
import '../../css/b/b3t9dm97l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="egilk-bwl"/><path class="pghfspw6u"/><path class="at63mo13c"/><path class="lczvtsbnr"/><path class="sby6i2b3l"/><path class="b3t9dm97l"/></g>`,
		"fallback": "fmicon:document-copy-outline",
	});
}

export default Component;
