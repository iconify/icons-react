import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zsu5s8asr.css';
import '../../css/y/yqhhjrb4t.css';
import '../../css/x/xchrl80ev.css';
import '../../css/q/qinwsd4-w.css';
import '../../css/w/wwod3xb_s.css';
import '../../css/o/odp5r2t5v.css';
import '../../css/z/zc4xxyhgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zsu5s8asr"/><path class="yqhhjrb4t"/><path class="xchrl80ev"/><path class="qinwsd4-w"/><path class="wwod3xb_s"/><path class="odp5r2t5v"/><path class="zc4xxyhgw"/></g>`,
		"fallback": "fmicon:ruler-pen-outline",
	});
}

export default Component;
