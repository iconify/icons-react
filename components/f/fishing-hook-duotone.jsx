import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/cqjsigbup.css';
import '../../css/s/srb-6mbkb.css';
import '../../css/i/ixee8hbiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="cqjsigbup"/><path class="srb-6mbkb"/><path class="ixee8hbiw"/></g>`,
		"fallback": "kineticons:fishing-hook-duotone",
	});
}

export default Component;
