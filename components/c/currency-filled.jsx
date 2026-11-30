import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pi9xfjbju.css';
import '../../css/b/bhft51b0j.css';
import '../../css/k/k25kx2uvd.css';
import '../../css/x/xlfplukwe.css';
import '../../css/g/gd_mfgb8t.css';
import '../../css/t/tbpfyfb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pi9xfjbju"/><path class="bhft51b0j"/><path class="k25kx2uvd"/><path class="xlfplukwe"/><path class="gd_mfgb8t"/><path class="tbpfyfb6k"/></g>`,
		"fallback": "kineticons:currency-filled",
	});
}

export default Component;
