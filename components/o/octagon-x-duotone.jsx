import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lamssnihi.css';
import '../../css/s/skzpazofm.css';
import '../../css/a/arq593bkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lamssnihi"/><path class="skzpazofm"/><path class="lamssnihi"/><path class="arq593bkp"/></g>`,
		"fallback": "kineticons:octagon-x-duotone",
	});
}

export default Component;
