import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy2g4bc3w.css';
import '../../css/n/n5jerv7mv.css';
import '../../css/b/b162apb4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xy2g4bc3w"/><circle class="n5jerv7mv"/><path class="b162apb4x"/></g>`,
		"fallback": "nodo:tic-tac-toe",
	});
}

export default Component;
