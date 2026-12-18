import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/itx3qnt6r.css';
import '../../css/b/b9c-gibfl.css';
import '../../css/a/a7k_xbboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="itx3qnt6r"/><path class="b9c-gibfl"/><line x1="17" x2="4.5" y1="17.5" y2="17.5"/><path class="a7k_xbboi"/></g>`,
		"fallback": "nodo:decimal-decrease",
	});
}

export default Component;
