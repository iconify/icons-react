import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xs83-0lts.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/u/uj5lfdi4h.css';
import '../../css/l/lehmr8fmk.css';
import '../../css/l/lrhp65bse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xs83-0lts"/><path class="c5mf0sgjz"/><path class="uj5lfdi4h"/><path class="lehmr8fmk"/><path class="lrhp65bse"/></g>`,
		"fallback": "fmicon:gift",
	});
}

export default Component;
