import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rxyste3cf.css';
import '../../css/w/wd4nwzh_q.css';
import '../../css/x/xtekmibey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rxyste3cf"/><rect class="wd4nwzh_q"/><line x1="12" x2="12" y1="8" y2="12"/><path class="xtekmibey"/></g>`,
		"fallback": "nodo:network-settings",
	});
}

export default Component;
