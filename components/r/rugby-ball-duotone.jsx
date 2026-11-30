import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q22ybybsc.css';
import '../../css/l/lxtc-wp5b.css';
import '../../css/u/uxwe25bjt.css';
import '../../css/y/ygf6n4b0k.css';
import '../../css/g/gx5t5bbfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q22ybybsc"/><path class="lxtc-wp5b"/><path class="uxwe25bjt"/><path class="q22ybybsc"/><path class="ygf6n4b0k"/><path class="gx5t5bbfu"/></g>`,
		"fallback": "kineticons:rugby-ball-duotone",
	});
}

export default Component;
