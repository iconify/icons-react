import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pr52f_b5y.css';
import '../../css/f/ftfleppyb.css';
import '../../css/l/lxgiclw3k.css';
import '../../css/n/n38di8k_m.css';
import '../../css/t/tnvshusni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pr52f_b5y"><path class="ftfleppyb"/><path class="lxgiclw3k"/><path class="n38di8k_m"/><path class="tnvshusni"/></g>`,
		"fallback": "biskit:wifi",
	});
}

export default Component;
