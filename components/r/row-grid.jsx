import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjrimdb0k.css';
import '../../css/n/nj5-45m0n.css';
import '../../css/u/uza_8ubkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hjrimdb0k"/><rect class="nj5-45m0n"/><rect class="uza_8ubkc"/></g>`,
		"fallback": "nodo:row-grid",
	});
}

export default Component;
