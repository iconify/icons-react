import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/yzxgrogaf.css';
import '../../css/e/eaqqidcxh.css';
import '../../css/n/n7blcbowo.css';
import '../../css/h/hdyhhkbof.css';
import '../../css/x/x0_dfrbtw.css';
import '../../css/d/d79-0rbiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow yzxgrogaf"/><path class="eaqqidcxh"/><path class="n7blcbowo"/><path class="hdyhhkbof"/><path class="x0_dfrbtw"/><path class="d79-0rbiu wm-s"/></g>`,
		"fallback": "withicons-retro:spray-can",
	});
}

export default Component;
