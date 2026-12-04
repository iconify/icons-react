import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xa_5404tb.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x8n-yrb_i.css';
import '../../css/x/xeohr_bxq.css';
import '../../css/b/bo1-jj6up.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary xa_5404tb"/><g class="dt0cm9dhy primary"><path class="x8n-yrb_i"/><path class="xeohr_bxq"/><path class="bo1-jj6up"/></g>`,
		"fallback": "iconaut:outlet-type-f-duo",
	});
}

export default Component;
