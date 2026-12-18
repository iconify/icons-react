import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mcbtv5bil.css';
import '../../css/e/elckfjbzg.css';
import '../../css/o/ofsuro8ju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mcbtv5bil"/><path class="elckfjbzg"/><path class="ofsuro8ju"/></g>`,
		"fallback": "kubai-line:octagon-alert",
	});
}

export default Component;
