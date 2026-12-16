import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/dqlvt6zce.css';
import '../../css/m/mzlfdektu.css';
import '../../css/q/qy840ccgp.css';
import '../../css/a/act_wsbzn.css';
import '../../css/f/fuql-mbfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="dqlvt6zce wm-shadow"/><path class="mzlfdektu"/><path class="qy840ccgp"/><path class="act_wsbzn"/><path class="fuql-mbfg"/></g>`,
		"fallback": "withicons-retro:shoe",
	});
}

export default Component;
