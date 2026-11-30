import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/riehwmtlb.css';
import '../../css/q/q0ladwbck.css';
import '../../css/r/r8pa2fqpn.css';
import '../../css/t/tte0oe2jt.css';
import '../../css/b/bytzq2hdx.css';
import '../../css/d/dtlccjbxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="riehwmtlb"/><path class="q0ladwbck"/><path class="r8pa2fqpn"/><path class="tte0oe2jt"/><path class="bytzq2hdx"/><path class="dtlccjbxq"/><path class="riehwmtlb"/></g>`,
		"fallback": "kineticons:car-battery-duotone",
	});
}

export default Component;
