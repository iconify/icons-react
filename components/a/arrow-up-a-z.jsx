import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yw227t0mb.css';
import '../../css/w/wd-bv-4yv.css';
import '../../css/j/jbhgsbesg.css';
import '../../css/l/lz-8-nj8v.css';
import '../../css/b/bjx_ambbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yw227t0mb"/><path class="wd-bv-4yv"/><path class="jbhgsbesg"/><path class="lz-8-nj8v"/><path class="bjx_ambbj"/></g>`,
		"fallback": "kineticons:arrow-up-a-z",
	});
}

export default Component;
