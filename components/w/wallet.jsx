import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebtan7blo.css';
import '../../css/f/f9jdxcc0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ebtan7blo"/><path class="f9jdxcc0t"/></g>`,
		"fallback": "nodo:wallet",
	});
}

export default Component;
