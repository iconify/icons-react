import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bufgiebjd.css';
import '../../css/u/ureyv6b-s.css';
import '../../css/s/swzn-tebp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bufgiebjd"/><path class="ureyv6b-s"/><path class="swzn-tebp"/></g>`,
		"fallback": "kubai-line:car-battery",
	});
}

export default Component;
