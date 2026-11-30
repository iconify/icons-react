import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h3a-npuav.css';
import '../../css/f/fkf_gcbra.css';
import '../../css/v/v9nl9ubka.css';
import '../../css/l/l0z7beb2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h3a-npuav"/><path class="fkf_gcbra"/><path class="v9nl9ubka"/><path class="l0z7beb2s"/><path class="h3a-npuav"/></g>`,
		"fallback": "kineticons:tool-case-duotone",
	});
}

export default Component;
