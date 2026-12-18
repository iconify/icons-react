import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p5sap7bvh.css';
import '../../css/p/p0wri49th.css';
import '../../css/l/lk98iyb2o.css';
import '../../css/b/bxp4ocvgu.css';
import '../../css/o/o-4w_3p2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p5sap7bvh"/><line x1="8" x2="8" y1="17.25" y2="18.5"/><path class="p0wri49th"/><circle class="lk98iyb2o"/><circle class="bxp4ocvgu"/><line x1="15.1" x2="18.5" y1="7.9" y2="10"/><path class="o-4w_3p2b"/></g>`,
		"fallback": "nodo:robot-arm",
	});
}

export default Component;
