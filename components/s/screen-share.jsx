import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pnnac-b3s.css';
import '../../css/k/k_6dcrbdi.css';
import '../../css/m/mujd5qb6h.css';
import '../../css/v/v3_7vcbms.css';
import '../../css/c/ckrncjf4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="pnnac-b3s"/><path class="k_6dcrbdi"/><path class="mujd5qb6h"/><path class="v3_7vcbms"/><path class="ckrncjf4t"/></g>`,
		"fallback": "matita:screen-share",
	});
}

export default Component;
