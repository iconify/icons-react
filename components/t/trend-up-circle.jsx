import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/c/c1o5c3bnd.css';
import '../../css/x/xilobvjvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="kgboqa7fa"/><path class="c1o5c3bnd"/><path class="xilobvjvl"/></g>`,
		"fallback": "biskit:trend-up-circle",
	});
}

export default Component;
