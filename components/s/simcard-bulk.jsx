import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t7x5__bmx.css';
import '../../css/s/s_tp6rebw.css';
import '../../css/k/k3hsk-4_e.css';
import '../../css/y/yxje-bb2v.css';
import '../../css/z/zyfp9lb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t7x5__bmx"/><path class="s_tp6rebw"/><path class="k3hsk-4_e"/><path class="yxje-bb2v"/><path class="zyfp9lb_f"/></g>`,
		"fallback": "fmicon:simcard-bulk",
	});
}

export default Component;
