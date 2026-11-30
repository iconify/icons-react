import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/avdi6jb1o.css';
import '../../css/m/mkfxmr-xj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="avdi6jb1o"/><path class="mkfxmr-xj"/></g>`,
		"fallback": "kineticons:plus-duotone",
	});
}

export default Component;
