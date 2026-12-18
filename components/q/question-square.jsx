import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/q/q7j0vmh9z.css';
import '../../css/o/o-xf1kbxa.css';
import '../../css/l/l5hci9f1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="q7j0vmh9z"/><path class="o-xf1kbxa"/><path class="l5hci9f1o"/></g>`,
		"fallback": "biskit:question-square",
	});
}

export default Component;
