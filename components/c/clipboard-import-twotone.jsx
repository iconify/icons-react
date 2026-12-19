import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/r/r1zc4k1lf.css';
import '../../css/v/v40plcb0o.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/k5t4u-boh.css';
import '../../css/e/eb1vgebrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="d1-63ob8i"/><path class="r1zc4k1lf"/><path class="v40plcb0o"/><g class="n52mgrb1s"><path class="k5t4u-boh"/><path class="eb1vgebrr"/></g></g>`,
		"fallback": "fmicon:clipboard-import-twotone",
	});
}

export default Component;
