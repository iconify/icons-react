import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wcg579bnl.css';
import '../../css/s/sf_wg5b9a.css';
import '../../css/h/ht__sqe9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wcg579bnl"/><rect class="sf_wg5b9a"/><path class="ht__sqe9n"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:milk-off",
	});
}

export default Component;
