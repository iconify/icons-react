import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf5mkcmly.css';
import '../../css/m/mc0xsbc8v.css';
import '../../css/a/arc4vc-zt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rf5mkcmly"/><rect class="mc0xsbc8v"/><path class="arc4vc-zt"/></g>`,
		"fallback": "nodo:martial-arts",
	});
}

export default Component;
