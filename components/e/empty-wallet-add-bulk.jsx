import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yhl32zgde.css';
import '../../css/m/mig49p1hm.css';
import '../../css/a/axqc3wnkh.css';
import '../../css/v/vag5802ye.css';
import '../../css/j/jxab_cbvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yhl32zgde"/><path class="mig49p1hm"/><path class="axqc3wnkh"/><path class="vag5802ye"/><path class="jxab_cbvf"/></g>`,
		"fallback": "fmicon:empty-wallet-add-bulk",
	});
}

export default Component;
