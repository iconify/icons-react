import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rxhol8cfk.css';
import '../../css/a/awk808b0u.css';
import '../../css/c/ch4pqrb5k.css';
import '../../css/f/fpe_5yb7p.css';
import '../../css/u/u17kfkbst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rxhol8cfk"/><path class="awk808b0u"/><path class="ch4pqrb5k"/><path class="fpe_5yb7p"/><path class="u17kfkbst"/></g>`,
		"fallback": "fmicon:gemini-bulk",
	});
}

export default Component;
