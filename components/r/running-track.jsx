import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh0nnqfbh.css';
import '../../css/j/j1-anqbom.css';
import '../../css/d/dqqydsjrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lh0nnqfbh"/><rect class="j1-anqbom"/><rect class="dqqydsjrg"/></g>`,
		"fallback": "nodo:running-track",
	});
}

export default Component;
