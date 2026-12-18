import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1qzstdcu.css';
import '../../css/r/rkrruvb8e.css';
import '../../css/w/wv-rkng5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b1qzstdcu"/><line x1="8" x2="10.75" y1="18.25" y2="18.25"/><circle class="rkrruvb8e"/><circle class="wv-rkng5y"/></g>`,
		"fallback": "nodo:inhaler",
	});
}

export default Component;
