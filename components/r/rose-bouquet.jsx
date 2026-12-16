import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z8jzrfblx.css';
import '../../css/b/buepte0yw.css';
import '../../css/k/kan8ebajo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z8jzrfblx"/><path class="buepte0yw wm-a"/><path class="kan8ebajo wm-a"/></g>`,
		"fallback": "withicons:rose-bouquet",
	});
}

export default Component;
