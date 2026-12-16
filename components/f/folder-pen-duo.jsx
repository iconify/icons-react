import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j--tro1zl.css';
import '../../css/e/eck0tu8dx.css';
import '../../css/s/sava3rbel.css';
import '../../css/q/q3rc1srvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j--tro1zl"/><path class="eck0tu8dx wm-s"/><path class="sava3rbel wm-s"/><path class="q3rc1srvw"/></g>`,
		"fallback": "withicons:folder-pen-duo",
	});
}

export default Component;
