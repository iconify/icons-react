import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y7mp_ib2d.css';
import '../../css/a/avvilnbqt.css';
import '../../css/e/ekpv52oqp.css';
import '../../css/h/hk2zh7r9h.css';
import '../../css/d/du3lp9jdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y7mp_ib2d"/><path class="avvilnbqt"/><path class="ekpv52oqp"/><path class="hk2zh7r9h"/><path class="avvilnbqt"/><path class="du3lp9jdq"/></g>`,
		"fallback": "kineticons:paintbrush-vertical-duotone",
	});
}

export default Component;
