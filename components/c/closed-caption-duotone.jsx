import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/l/lho04ezla.css';
import '../../css/j/je3usacka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="lho04ezla"/><path class="je3usacka"/><path class="zict2q9lv"/></g>`,
		"fallback": "kineticons:closed-caption-duotone",
	});
}

export default Component;
