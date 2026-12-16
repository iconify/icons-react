import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rmxw6d81w.css';
import '../../css/h/h1uoy07gn.css';
import '../../css/t/t5l1wlbzm.css';
import '../../css/b/buk_scc2f.css';
import '../../css/n/njmmdi-ci.css';
import '../../css/z/z0z_ywiop.css';
import '../../css/z/z-2nsdbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rmxw6d81w wm-shadow"/><path class="h1uoy07gn"/><path class="t5l1wlbzm"/><path class="buk_scc2f"/><path class="njmmdi-ci"/><path class="z0z_ywiop"/><path class="z-2nsdbpi"/></g>`,
		"fallback": "withicons-retro:cable-car",
	});
}

export default Component;
