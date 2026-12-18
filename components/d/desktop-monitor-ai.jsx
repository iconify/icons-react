import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/etqjmkbku.css';
import '../../css/a/alx84-bhu.css';
import '../../css/d/dx8xc4byc.css';
import '../../css/q/q_3wnl3_k.css';
import '../../css/q/qxq3-kdkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="etqjmkbku"/><path class="alx84-bhu"/><path class="dx8xc4byc"/><path class="q_3wnl3_k"/><path class="qxq3-kdkj"/></g>`,
		"fallback": "biskit:desktop-monitor-ai",
	});
}

export default Component;
