import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k32iw1g1d.css';
import '../../css/t/tz0bfvh2n.css';
import '../../css/s/s2l1-m34b.css';
import '../../css/e/e4bd3bc1j.css';
import '../../css/l/l0ay_5b3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k32iw1g1d"/><path class="tz0bfvh2n"/><path class="s2l1-m34b"/><path class="e4bd3bc1j"/><path class="l0ay_5b3e"/></g>`,
		"fallback": "kubai-line:wardrobe",
	});
}

export default Component;
