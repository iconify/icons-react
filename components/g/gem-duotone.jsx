import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/niu5xehyq.css';
import '../../css/t/touien8ff.css';
import '../../css/r/rw6ho_bav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="niu5xehyq"/><path class="touien8ff"/><path class="niu5xehyq"/><path class="rw6ho_bav"/></g>`,
		"fallback": "kineticons:gem-duotone",
	});
}

export default Component;
