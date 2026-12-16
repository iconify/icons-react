import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zc3svkblt.css';
import '../../css/x/xdjx_mb3x.css';
import '../../css/h/h3qeyzb9j.css';
import '../../css/n/n2sgz1bea.css';
import '../../css/a/arttb3bed.css';
import '../../css/l/lrgkhswwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zc3svkblt"/><path class="xdjx_mb3x"/><path class="h3qeyzb9j"/><path class="n2sgz1bea"/><path class="arttb3bed"/><path class="lrgkhswwk"/></g>`,
		"fallback": "withicons-retro:badge-minus",
	});
}

export default Component;
