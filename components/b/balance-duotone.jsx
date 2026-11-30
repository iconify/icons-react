import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t29xu2b_r.css';
import '../../css/i/ihcmgsbrp.css';
import '../../css/f/fdw29tgex.css';
import '../../css/a/au3wz5bsb.css';
import '../../css/p/pn3rkccoe.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/u/usqoo0biv.css';
import '../../css/x/x17sg2sil.css';
import '../../css/u/uik7l-bvt.css';
import '../../css/w/wneoubc6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t29xu2b_r"/><path class="ihcmgsbrp"/><path class="fdw29tgex"/><path class="au3wz5bsb"/><path class="pn3rkccoe"/><path class="h2-2dgnfu"/><path class="usqoo0biv"/><path class="x17sg2sil"/><path class="uik7l-bvt"/><path class="wneoubc6n"/></g>`,
		"fallback": "kineticons:balance-duotone",
	});
}

export default Component;
