import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s6crag3mj.css';
import '../../css/r/r4t5wml5h.css';
import '../../css/k/kxjwwwbtf.css';
import '../../css/u/ulq6fub2n.css';
import '../../css/f/f2nghlbib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s6crag3mj"/><path class="r4t5wml5h"/><path class="kxjwwwbtf"/><path class="ulq6fub2n"/><path class="f2nghlbib"/></g>`,
		"fallback": "fmicon:3d-cube-scan-bold",
	});
}

export default Component;
