import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fa97wxb6q.css';
import '../../css/q/qai-bxbpy.css';
import '../../css/h/he-b50spf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fa97wxb6q"/><line x1="11" x2="13" y1="16.75" y2="16.75"/><circle class="qai-bxbpy"/><circle class="he-b50spf"/></g>`,
		"fallback": "nodo:beard",
	});
}

export default Component;
