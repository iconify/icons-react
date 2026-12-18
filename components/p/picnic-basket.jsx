import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n-tys2zyv.css';
import '../../css/n/n4botwy8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n-tys2zyv"/><line x1="3.9" x2="20.1" y1="14" y2="14"/><path class="n4botwy8v"/></g>`,
		"fallback": "nodo:picnic-basket",
	});
}

export default Component;
