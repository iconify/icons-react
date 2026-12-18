import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_v823qwi.css';
import '../../css/j/judyhnpup.css';
import '../../css/t/t4vj-8s1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h_v823qwi"/><path class="judyhnpup"/><path class="t4vj-8s1m"/></g>`,
		"fallback": "kubai-line:monitor-stop",
	});
}

export default Component;
