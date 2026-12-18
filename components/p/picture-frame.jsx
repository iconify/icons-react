import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pp1jh9bup.css';
import '../../css/x/x2ao_gwjw.css';
import '../../css/d/d8uyrg-qy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pp1jh9bup"/><rect class="x2ao_gwjw"/><path class="d8uyrg-qy"/></g>`,
		"fallback": "nodo:picture-frame",
	});
}

export default Component;
