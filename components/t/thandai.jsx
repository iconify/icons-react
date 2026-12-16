import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u5b-p-baj.css';
import '../../css/a/a6lg4ubyz.css';
import '../../css/y/yexu0pbhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u5b-p-baj wm-k"/><path class="a6lg4ubyz"/><path class="wm-a yexu0pbhd"/></g>`,
		"fallback": "withicons:thandai",
	});
}

export default Component;
