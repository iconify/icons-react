import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z4bh7bbzc.css';
import '../../css/m/msnw7b9uc.css';
import '../../css/h/hs6gmbb6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="z4bh7bbzc"/><path class="msnw7b9uc"/><path class="hs6gmbb6o"/></g>`,
		"fallback": "kubai-line:submarine",
	});
}

export default Component;
