import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x2qsz7bus.css';
import '../../css/k/kqttp4b6r.css';
import '../../css/k/kd1m1myhy.css';
import '../../css/l/l131yfb2j.css';
import '../../css/n/ng-3ipbsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x2qsz7bus"/><path class="kqttp4b6r"/><path class="kd1m1myhy"/><path class="l131yfb2j"/><path class="ng-3ipbsn"/></g>`,
		"fallback": "fmicon:alarm-bulk",
	});
}

export default Component;
