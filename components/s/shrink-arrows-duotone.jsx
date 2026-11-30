import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mcacgg2qd.css';
import '../../css/n/n5qg2ab-l.css';
import '../../css/b/blpwvccsq.css';
import '../../css/w/wjffkvens.css';
import '../../css/k/k1dg93_pu.css';
import '../../css/e/ezmm425jt.css';
import '../../css/s/sie-zsbta.css';
import '../../css/m/m8z7zkbik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mcacgg2qd"/><path class="n5qg2ab-l"/><path class="blpwvccsq"/><path class="wjffkvens"/><path class="k1dg93_pu"/><path class="ezmm425jt"/><path class="sie-zsbta"/><path class="m8z7zkbik"/></g>`,
		"fallback": "kineticons:shrink-arrows-duotone",
	});
}

export default Component;
