import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kojh02b5g.css';
import '../../css/w/wlfqy-bxm.css';
import '../../css/q/qb1rqib1q.css';
import '../../css/a/aw3-e2bwc.css';
import '../../css/i/ikiy96-2g.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="kojh02b5g"/><path class="wlfqy-bxm"/><path class="qb1rqib1q wm-shine"/><path class="aw3-e2bwc wm-k"/><path class="ikiy96-2g wm-a"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:car-front",
	});
}

export default Component;
