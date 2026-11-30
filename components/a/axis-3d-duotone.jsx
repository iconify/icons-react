import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o_qphnb8w.css';
import '../../css/y/yahr-3bek.css';
import '../../css/s/ssq5msbfd.css';
import '../../css/u/ud5_ya1is.css';
import '../../css/p/pm4cvlhob.css';
import '../../css/g/g82h9sb_i.css';
import '../../css/l/lbomothhx.css';
import '../../css/w/wyo6qccts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o_qphnb8w"/><path class="yahr-3bek"/><path class="ssq5msbfd"/><path class="ud5_ya1is"/><path class="pm4cvlhob"/><path class="g82h9sb_i"/><path class="lbomothhx"/><path class="wyo6qccts"/></g>`,
		"fallback": "kineticons:axis-3d-duotone",
	});
}

export default Component;
