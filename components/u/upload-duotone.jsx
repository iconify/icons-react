import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jhvravyyw.css';
import '../../css/p/prsg4pjvy.css';
import '../../css/k/ki3biobba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jhvravyyw"/><path class="prsg4pjvy"/><path class="ki3biobba"/></g>`,
		"fallback": "kineticons:upload-duotone",
	});
}

export default Component;
