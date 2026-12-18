import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f6_yti_3h.css';
import '../../css/r/r_3v-zbrj.css';
import '../../css/k/k3xz2w_dg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="f6_yti_3h"/><path class="r_3v-zbrj"/><path class="k3xz2w_dg"/></g>`,
		"fallback": "biskit:routing-2",
	});
}

export default Component;
