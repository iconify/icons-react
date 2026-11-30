import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/egswc9e6q.css';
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
		"content": `<g class="dt0cm9dhy"><path class="egswc9e6q"/><path class="ocd3q5ses"/><path class="k5wwfjjgy"/><path class="xhoh5ub6f"/></g>`,
		"fallback": "kineticons:umbrella-filled",
	});
}

export default Component;
