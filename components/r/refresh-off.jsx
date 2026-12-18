import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xq0suobjb.css';
import '../../css/j/jrtsih4jq.css';
import '../../css/r/rkmvp3bny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xq0suobjb"/><path class="jrtsih4jq"/><path class="rkmvp3bny"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:refresh-off",
	});
}

export default Component;
