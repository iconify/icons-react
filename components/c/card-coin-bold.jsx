import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bqd1r3ert.css';
import '../../css/k/k38pcvbza.css';
import '../../css/o/oz5wy6bop.css';
import '../../css/l/l99r8bc-f.css';
import '../../css/x/xdc9dc9rc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bqd1r3ert"/><path class="k38pcvbza"/><path class="oz5wy6bop"/><path class="l99r8bc-f"/><path class="xdc9dc9rc"/></g>`,
		"fallback": "fmicon:card-coin-bold",
	});
}

export default Component;
