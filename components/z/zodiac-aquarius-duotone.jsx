import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/chrxt0_6x.css';
import '../../css/a/ar9xdqvbz.css';
import '../../css/a/ah6i1ebya.css';
import '../../css/t/tzgjucbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="chrxt0_6x"/><path class="ar9xdqvbz"/><path class="ah6i1ebya"/><path class="tzgjucbbh"/></g>`,
		"fallback": "kineticons:zodiac-aquarius-duotone",
	});
}

export default Component;
