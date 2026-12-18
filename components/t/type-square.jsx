import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/w/w29yb5ztm.css';
import '../../css/y/y-x_u5bks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="w29yb5ztm"/><path class="y-x_u5bks"/></g>`,
		"fallback": "kubai-line:type-square",
	});
}

export default Component;
