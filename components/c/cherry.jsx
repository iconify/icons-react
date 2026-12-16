import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jm6508b3g.css';
import '../../css/k/keda0t6xz.css';
import '../../css/j/j-79nrefc.css';
import '../../css/g/gw7pox__o.css';
import '../../css/k/k-ldx_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="jm6508b3g"/><circle class="keda0t6xz"/><path class="j-79nrefc"/><path class="gw7pox__o wm-a"/><circle class="k-ldx_byv wm-a"/></g>`,
		"fallback": "withicons:cherry",
	});
}

export default Component;
