import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mih65faod.css';
import '../../css/w/wm97--b9y.css';
import '../../css/u/uecz7bb5f.css';
import '../../css/f/fm6rij25n.css';
import '../../css/k/kq4xj8n1x.css';
import '../../css/v/v-z98ibqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mih65faod"/><path class="wm97--b9y"/><circle class="uecz7bb5f"/><circle class="fm6rij25n"/><circle class="kq4xj8n1x"/><circle class="v-z98ibqz"/></g>`,
		"fallback": "nodo:brake-disc",
	});
}

export default Component;
