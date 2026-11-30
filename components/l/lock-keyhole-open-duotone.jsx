import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lmmfbo2mt.css';
import '../../css/k/kzjenwi8x.css';
import '../../css/c/cbgw5tb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lmmfbo2mt"/><path class="kzjenwi8x"/><path class="lmmfbo2mt"/><path class="cbgw5tb5b"/></g>`,
		"fallback": "kineticons:lock-keyhole-open-duotone",
	});
}

export default Component;
