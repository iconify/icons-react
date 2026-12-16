import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/shu3xdl9q.css';
import '../../css/e/eecknhb8h.css';
import '../../css/c/cg9dk0bbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="shu3xdl9q"/><path class="eecknhb8h"/><circle class="cg9dk0bbx wm-a"/></g>`,
		"fallback": "withicons:rangoli-pattern",
	});
}

export default Component;
