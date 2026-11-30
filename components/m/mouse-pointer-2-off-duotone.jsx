import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z21yfzbos.css';
import '../../css/t/ttw99n7yd.css';
import '../../css/u/uwo_1614e.css';
import '../../css/g/gnqz-2njr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z21yfzbos"/><path class="ttw99n7yd"/><path class="uwo_1614e"/><path class="gnqz-2njr"/></g>`,
		"fallback": "kineticons:mouse-pointer-2-off-duotone",
	});
}

export default Component;
