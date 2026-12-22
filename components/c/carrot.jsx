import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w-9ok5yel.css';
import '../../css/t/tt3et8b5w.css';
import '../../css/g/gygz1-b_c.css';
import '../../css/h/hvhqlg-dv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="w-9ok5yel"/><path class="tt3et8b5w"/><path class="gygz1-b_c"/><path class="hvhqlg-dv"/></g>`,
		"fallback": "matita:carrot",
	});
}

export default Component;
