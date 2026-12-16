import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b1wyuygta.css';
import '../../css/x/xr400k93f.css';
import '../../css/n/nh8mykbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="b1wyuygta"/><path class="xr400k93f"/><path class="nh8mykbbe"/></g>`,
		"fallback": "withicons-bauhaus:arrow-down-up",
	});
}

export default Component;
