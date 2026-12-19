import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/va3ex0bri.css';
import '../../css/b/bjktlbbdu.css';
import '../../css/p/p1e-r2bza.css';
import '../../css/d/dx-hyr0ty.css';
import '../../css/x/xuex1vbkd.css';
import '../../css/l/lr36ribky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="va3ex0bri"/><path class="bjktlbbdu"/><path class="p1e-r2bza"/></g><path class="dx-hyr0ty"/><path class="xuex1vbkd"/><path class="lr36ribky"/></g>`,
		"fallback": "fmicon:backward-item-duotone",
	});
}

export default Component;
