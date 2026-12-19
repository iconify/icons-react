import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d0azltb1u.css';
import '../../css/w/wgehvfbfn.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/c/ckgr_tzft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d0azltb1u"/><path class="wgehvfbfn"/><path class="v0wj94bqg"/><path class="ckgr_tzft"/></g>`,
		"fallback": "fmicon:directbox-receive-bulk",
	});
}

export default Component;
