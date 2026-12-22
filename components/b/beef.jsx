import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gbuukbb5b.css';
import '../../css/d/d_s18jb0h.css';
import '../../css/h/hbo2rla-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gbuukbb5b"/><path class="d_s18jb0h"/><path class="hbo2rla-x"/></g>`,
		"fallback": "matita:beef",
	});
}

export default Component;
