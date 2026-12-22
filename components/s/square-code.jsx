import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lq_3asbfo.css';
import '../../css/l/l2mgkso6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lq_3asbfo"/><path class="l2mgkso6x"/></g>`,
		"fallback": "matita:square-code",
	});
}

export default Component;
