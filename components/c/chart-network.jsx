import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oip385blk.css';
import '../../css/n/nfpqr2lgn.css';
import '../../css/f/fcj3vrb6a.css';
import '../../css/t/t6bgmvbzo.css';
import '../../css/w/wfyy2v3qa.css';
import '../../css/x/xab1sxbol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="oip385blk"/><path class="nfpqr2lgn"/><path class="fcj3vrb6a"/><path class="t6bgmvbzo"/><path class="wfyy2v3qa"/><path class="xab1sxbol"/></g>`,
		"fallback": "matita:chart-network",
	});
}

export default Component;
