import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/htooc8ygo.css';
import '../../css/i/iysbe67xm.css';
import '../../css/k/kfpahiq6h.css';
import '../../css/a/aapqfdb7s.css';
import '../../css/r/rk1k3cc1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="htooc8ygo"/><path class="htooc8ygo"/><path class="iysbe67xm"/><path class="kfpahiq6h"/><path class="aapqfdb7s"/><path class="rk1k3cc1h"/></g>`,
		"fallback": "kineticons:microwave-duotone",
	});
}

export default Component;
