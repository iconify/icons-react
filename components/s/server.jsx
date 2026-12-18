import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/ppferyhfl.css';
import '../../css/e/e_jvt6jrv.css';
import '../../css/s/s_uippdbk.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/k/kjwx_svts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ppferyhfl"/><path class="e_jvt6jrv"/><path class="s_uippdbk"/><path class="tr3frx9dn"/><path class="kjwx_svts"/></g>`,
		"fallback": "kubai-line:server",
	});
}

export default Component;
