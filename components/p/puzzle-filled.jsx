import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o7oav6pmu.css';
import '../../css/v/v9pmb0bgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o7oav6pmu"/><path class="v9pmb0bgj"/></g>`,
		"fallback": "kineticons:puzzle-filled",
	});
}

export default Component;
