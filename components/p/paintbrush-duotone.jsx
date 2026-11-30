import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jvx0gaclu.css';
import '../../css/l/l47upbcwx.css';
import '../../css/n/ndpg37_5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jvx0gaclu"/><path class="l47upbcwx"/><path class="jvx0gaclu"/><path class="ndpg37_5i"/></g>`,
		"fallback": "kineticons:paintbrush-duotone",
	});
}

export default Component;
