import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/d2h0cpn8u.css';
import '../../css/d/djjffpfkt.css';
import '../../css/k/kf55s9joa.css';
import '../../css/l/lalwuobam.css';
import '../../css/y/ybh-fubno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="d2h0cpn8u"/><path class="djjffpfkt"/><path class="kf55s9joa"/><path class="lalwuobam"/><path class="ybh-fubno"/></g>`,
		"fallback": "kineticons:plug-duotone",
	});
}

export default Component;
