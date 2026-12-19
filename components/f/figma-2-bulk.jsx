import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/t/t1-7jvbwl.css';
import '../../css/e/e0eodijav.css';
import '../../css/e/emqgh6b4y.css';
import '../../css/t/tlnr0vbsa.css';
import '../../css/t/t328g-bwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="t1-7jvbwl"/><path class="e0eodijav"/><path class="emqgh6b4y"/><path class="tlnr0vbsa"/><path class="t328g-bwk"/></g>`,
		"fallback": "fmicon:figma-2-bulk",
	});
}

export default Component;
