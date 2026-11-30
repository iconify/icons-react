import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/b/b7aa76bmd.css';
import '../../css/l/l2y_xgkxc.css';
import '../../css/r/rbklnfj6i.css';
import '../../css/o/ox7go__cq.css';
import '../../css/y/y1o3jyx8h.css';
import '../../css/h/h8fw5-v2m.css';
import '../../css/l/lt2ed0c3q.css';
import '../../css/m/mnin56ohq.css';
import '../../css/i/iqfj9xbub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="b7aa76bmd"/><path class="l2y_xgkxc"/><path class="rbklnfj6i"/><path class="ox7go__cq"/><path class="y1o3jyx8h"/><path class="h8fw5-v2m"/><path class="lt2ed0c3q"/><path class="mnin56ohq"/><path class="iqfj9xbub"/></g>`,
		"fallback": "kineticons:perfume-bottle-duotone",
	});
}

export default Component;
