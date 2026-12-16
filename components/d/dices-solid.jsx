import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/k1zmtgbpd.css';
import '../../css/m/mscagq5wh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="k1zmtgbpd wm-k"/><path class="mscagq5wh wm-a"/></g>`,
		"fallback": "withicons:dices-solid",
	});
}

export default Component;
