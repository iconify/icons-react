import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf2xtpoew.css';
import '../../css/r/r6ewv5nha.css';
import '../../css/j/ja8_bzbrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rf2xtpoew"/><circle class="r6ewv5nha"/><circle class="ja8_bzbrz"/><line x1="2.75" x2="21.25" y1="20.75" y2="20.75"/></g>`,
		"fallback": "nodo:mine-cart",
	});
}

export default Component;
