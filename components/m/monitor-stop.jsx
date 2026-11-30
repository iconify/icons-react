import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k1-6c6b2q.css';
import '../../css/w/wjre_obue.css';
import '../../css/g/gm69nkbem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k1-6c6b2q"/><path class="wjre_obue"/><path class="gm69nkbem"/></g>`,
		"fallback": "kubai-line:monitor-stop",
	});
}

export default Component;
