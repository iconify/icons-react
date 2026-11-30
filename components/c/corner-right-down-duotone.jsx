import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/ph9_0abqt.css';
import '../../css/o/o0nsrbcea.css';
import '../../css/p/pwdyapbac.css';
import '../../css/q/qmncala0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ph9_0abqt"/><path class="o0nsrbcea"/><path class="pwdyapbac"/><path class="qmncala0e"/></g>`,
		"fallback": "kineticons:corner-right-down-duotone",
	});
}

export default Component;
