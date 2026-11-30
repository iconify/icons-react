import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/o/omqvnebre.css';
import '../../css/v/v1i-9ybga.css';
import '../../css/o/od2rfnbhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="omqvnebre"/><path class="v1i-9ybga"/><path class="od2rfnbhy"/></g>`,
		"fallback": "kubai-line:radar",
	});
}

export default Component;
