import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/b/b5k905blu.css';
import '../../css/k/kpzjolb1p.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/y/y02j-ln8m.css';
import '../../css/a/awxf_gb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="b5k905blu"/><path class="kpzjolb1p"/></g><path class="g7faa2bnd"/><path class="y02j-ln8m"/><path class="awxf_gb6k"/></g>`,
		"fallback": "fmicon:book-square-duotone",
	});
}

export default Component;
