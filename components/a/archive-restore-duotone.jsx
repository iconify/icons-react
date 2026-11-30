import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ugqyk1lne.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/d/d8if4ek7x.css';
import '../../css/k/kq2dfdb4w.css';
import '../../css/b/bhv90d9ri.css';
import '../../css/r/ricsl-blc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ugqyk1lne"/><path class="e_p-jesxv"/><path class="e_p-jesxv"/><path class="d8if4ek7x"/><path class="kq2dfdb4w"/><path class="bhv90d9ri"/><path class="ricsl-blc"/></g>`,
		"fallback": "kineticons:archive-restore-duotone",
	});
}

export default Component;
