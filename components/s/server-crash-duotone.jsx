import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qe245z3_x.css';
import '../../css/s/sdvks-hmn.css';
import '../../css/k/kq06xmb4f.css';
import '../../css/r/r99ahx16b.css';
import '../../css/o/oz62puhki.css';
import '../../css/v/v9f42xbeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qe245z3_x"/><path class="sdvks-hmn"/><path class="kq06xmb4f"/><path class="r99ahx16b"/><path class="oz62puhki"/><path class="v9f42xbeo"/></g>`,
		"fallback": "kineticons:server-crash-duotone",
	});
}

export default Component;
