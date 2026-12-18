import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/k/k0sv67bqm.css';
import '../../css/c/ctc0rleiz.css';
import '../../css/k/k95eui51o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="k0sv67bqm"/><path class="ctc0rleiz"/><path class="k95eui51o"/></g>`,
		"fallback": "kubai-line:microwave",
	});
}

export default Component;
