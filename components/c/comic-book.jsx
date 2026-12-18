import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/e/e7jd6cwuz.css';
import '../../css/n/nwjb9vxkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="r74nz77gr"/><line x1="4" x2="20" y1="9" y2="9"/><line x1="9.5" x2="9.5" y1="9" y2="21.25"/><path class="e7jd6cwuz"/><path class="nwjb9vxkz"/></g>`,
		"fallback": "nodo:comic-book",
	});
}

export default Component;
