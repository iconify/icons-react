import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z_mveltte.css';
import '../../css/w/w1kjkr0zi.css';
import '../../css/o/oo48usm1t.css';
import '../../css/j/j9vswg6aw.css';
import '../../css/b/b4k04cc0t.css';
import '../../css/c/cx6g46btp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow z_mveltte"/><path class="w1kjkr0zi"/><path class="oo48usm1t"/><path class="j9vswg6aw"/><path class="b4k04cc0t"/><path class="cx6g46btp"/></g>`,
		"fallback": "withicons-retro:cctv",
	});
}

export default Component;
