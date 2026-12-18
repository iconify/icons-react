import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhntpwo5b.css';
import '../../css/b/brqg84zhi.css';
import '../../css/i/inprv8oog.css';
import '../../css/x/xln2_pb3j.css';
import '../../css/v/v042rlx8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jhntpwo5b"/><path class="brqg84zhi"/><line x1="7.75" x2="7.75" y1="2.75" y2="17.75"/><path class="inprv8oog"/><circle class="xln2_pb3j"/><path class="v042rlx8w"/></g>`,
		"fallback": "nodo:law-book",
	});
}

export default Component;
