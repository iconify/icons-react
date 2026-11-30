import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ugqyk1lne.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/c/cfdkj1bhe.css';
import '../../css/t/t83wuugmn.css';
import '../../css/g/g3a6gebrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ugqyk1lne"/><path class="e_p-jesxv"/><path class="e_p-jesxv"/><path class="cfdkj1bhe"/><path class="t83wuugmn"/><path class="g3a6gebrw"/></g>`,
		"fallback": "kineticons:archive-x-duotone",
	});
}

export default Component;
