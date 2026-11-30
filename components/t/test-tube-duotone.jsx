import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/oq5zb4b0v.css';
import '../../css/t/tdkluy51h.css';
import '../../css/e/egbb448cf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="oq5zb4b0v"/><path class="tdkluy51h"/><path class="egbb448cf"/></g>`,
		"fallback": "kineticons:test-tube-duotone",
	});
}

export default Component;
