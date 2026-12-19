import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/buw6aibjf.css';
import '../../css/r/rlgz_hgem.css';
import '../../css/t/tprg6ib3t.css';
import '../../css/n/n_y7gyxmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="buw6aibjf"/><path class="rlgz_hgem"/><path class="tprg6ib3t"/><path class="n_y7gyxmg"/></g>`,
		"fallback": "fmicon:simcard-outline",
	});
}

export default Component;
