import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_1tfnbol.css';
import '../../css/b/b5crp-bkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p_1tfnbol"/><path class="b5crp-bkf"/></g>`,
		"fallback": "biskit:sticker-smile",
	});
}

export default Component;
