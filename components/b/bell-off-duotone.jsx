import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s-aexh-bw.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/t/tyz_nibdy.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rnclsfs6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s-aexh-bw"/><path class="cya2h9bxi"/><path class="tyz_nibdy"/><path class="sxs-rfblv"/><path class="rnclsfs6q"/></g>`,
		"fallback": "kineticons:bell-off-duotone",
	});
}

export default Component;
