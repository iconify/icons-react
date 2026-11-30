import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w_42d8blt.css';
import '../../css/i/i34cwno3g.css';
import '../../css/g/g5d30cc0w.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/k/knb-vac-b.css';
import '../../css/q/qjqhkmsfq.css';
import '../../css/t/tdkluy51h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w_42d8blt"/><path class="i34cwno3g"/><path class="g5d30cc0w"/><path class="sxs-rfblv"/><path class="knb-vac-b"/><path class="qjqhkmsfq"/><path class="tdkluy51h"/></g>`,
		"fallback": "kineticons:flask-off-duotone",
	});
}

export default Component;
