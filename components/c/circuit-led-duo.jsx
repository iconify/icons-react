import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r84qdub1j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g5hu45bgh.css';
import '../../css/r/rpkvy4qem.css';
import '../../css/i/i7t6vcqpv.css';
import '../../css/i/i6-3pmf6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r84qdub1j secondary"/><g class="dt0cm9dhy primary"><path class="g5hu45bgh"/><path class="rpkvy4qem"/><path class="i7t6vcqpv"/><path class="i6-3pmf6s"/></g>`,
		"fallback": "iconaut:circuit-led-duo",
	});
}

export default Component;
