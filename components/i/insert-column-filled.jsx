import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgd_07qjh.css';
import '../../css/g/geu8e_c9z.css';
import '../../css/t/tjff8zbtd.css';
import '../../css/m/mok4xybpm.css';
import '../../css/g/gdu42ackr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgd_07qjh"/><path class="geu8e_c9z"/><path class="tjff8zbtd"/><path class="mok4xybpm"/><path class="gdu42ackr"/></g>`,
		"fallback": "kineticons:insert-column-filled",
	});
}

export default Component;
