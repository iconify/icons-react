import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/b/br2c5qb-a.css';
import '../../css/m/mqtixbwqo.css';
import '../../css/r/rw52-bbtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="br2c5qb-a"/><path class="mqtixbwqo"/><path class="rw52-bbtm"/></g>`,
		"fallback": "kineticons:app-window-duotone",
	});
}

export default Component;
