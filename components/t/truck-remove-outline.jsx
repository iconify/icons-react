import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eaq7bab5d.css';
import '../../css/r/rfal0jx0u.css';
import '../../css/u/u31p8n0cs.css';
import '../../css/a/ae2sjlhli.css';
import '../../css/m/ma_hk2b8j.css';
import '../../css/g/g3defobdd.css';
import '../../css/p/pyslco80a.css';
import '../../css/f/fx0vztb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eaq7bab5d"/><path class="rfal0jx0u"/><path class="u31p8n0cs"/><path class="ae2sjlhli"/><path class="ma_hk2b8j"/><path class="g3defobdd"/><path class="pyslco80a"/><path class="fx0vztb7g"/></g>`,
		"fallback": "fmicon:truck-remove-outline",
	});
}

export default Component;
