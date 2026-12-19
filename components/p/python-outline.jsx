import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g76bw6b8m.css';
import '../../css/c/c1p17b2xx.css';
import '../../css/k/kg5044boo.css';
import '../../css/r/r5xwg2dtx.css';
import '../../css/i/ib-s6sjrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g76bw6b8m"/><path class="c1p17b2xx"/><path class="kg5044boo"/><path class="r5xwg2dtx"/><path class="ib-s6sjrv"/></g>`,
		"fallback": "fmicon:python-outline",
	});
}

export default Component;
