import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k-to67b-m.css';
import '../../css/r/rnnqt6_3w.css';
import '../../css/d/d0z-qtb4e.css';
import '../../css/m/m7ztswb3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k-to67b-m"/><path class="rnnqt6_3w"/><path class="d0z-qtb4e"/><path class="m7ztswb3m"/></g>`,
		"fallback": "kubai-line:bed-double",
	});
}

export default Component;
