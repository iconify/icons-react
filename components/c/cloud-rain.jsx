import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f9s0etbdg.css';
import '../../css/r/rvvflkghy.css';
import '../../css/m/mdi1rt8bm.css';
import '../../css/l/l_2oj7sph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f9s0etbdg"/><path class="rvvflkghy"/><path class="mdi1rt8bm"/><path class="l_2oj7sph"/></g>`,
		"fallback": "kubai-line:cloud-rain",
	});
}

export default Component;
