import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/r/r5whcp8tt.css';
import '../../css/t/tn7kwvsgi.css';
import '../../css/k/k9_82-bkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="r5whcp8tt"/><circle class="tn7kwvsgi"/><line x1="12.25" x2="21.25" y1="16.25" y2="16.25"/><path class="k9_82-bkl"/></g>`,
		"fallback": "nodo:user-globe",
	});
}

export default Component;
