import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/svye08bak.css';
import '../../css/x/x7cwq4glg.css';
import '../../css/d/d41nsdboe.css';
import '../../css/r/ru-bkgkrc.css';
import '../../css/j/juecgczwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="svye08bak wm-k"/><path class="wm-k x7cwq4glg"/><path class="d41nsdboe wm-k"/><path class="ru-bkgkrc wm-shine"/><path class="juecgczwf wm-s"/></g>`,
		"fallback": "withicons-utsav:watermelon",
	});
}

export default Component;
