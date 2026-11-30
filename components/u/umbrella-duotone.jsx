import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ocd3q5ses.css';
import '../../css/k/k5wwfjjgy.css';
import '../../css/x/xhoh5ub6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ocd3q5ses"/><path class="k5wwfjjgy"/><path class="xhoh5ub6f"/><path class="ocd3q5ses"/></g>`,
		"fallback": "kineticons:umbrella-duotone",
	});
}

export default Component;
