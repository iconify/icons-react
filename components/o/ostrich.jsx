import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u84pe6dwt.css';
import '../../css/j/jz65t0b1p.css';
import '../../css/b/blutu4esm.css';
import '../../css/p/p955g3biq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u84pe6dwt"/><path class="jz65t0b1p"/><circle class="blutu4esm"/><line x1="6.5" x2="4.5" y1="4.25" y2="4.75"/><path class="p955g3biq"/></g>`,
		"fallback": "nodo:ostrich",
	});
}

export default Component;
