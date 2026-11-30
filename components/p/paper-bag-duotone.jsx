import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o0dqc9buy.css';
import '../../css/v/vjlwd2byl.css';
import '../../css/z/z2lxf4pjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o0dqc9buy"/><path class="vjlwd2byl"/><path class="z2lxf4pjg"/></g>`,
		"fallback": "kineticons:paper-bag-duotone",
	});
}

export default Component;
