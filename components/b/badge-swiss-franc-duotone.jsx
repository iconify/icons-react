import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/o/oniw4_b7w.css';
import '../../css/s/sjum3gblg.css';
import '../../css/c/c_gutr67v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="oniw4_b7w"/><path class="sjum3gblg"/><path class="c_gutr67v"/></g>`,
		"fallback": "kineticons:badge-swiss-franc-duotone",
	});
}

export default Component;
