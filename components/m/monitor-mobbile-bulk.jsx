import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tbpnuepef.css';
import '../../css/j/jodsmsb1q.css';
import '../../css/k/kxicxtybe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tbpnuepef"/><path class="jodsmsb1q"/><path class="kxicxtybe"/></g>`,
		"fallback": "fmicon:monitor-mobbile-bulk",
	});
}

export default Component;
