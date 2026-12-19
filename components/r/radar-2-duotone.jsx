import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/p/p9vtvob2v.css';
import '../../css/h/ho97i-b-b.css';
import '../../css/h/hoaf6nbhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="p9vtvob2v"/></g><path class="ho97i-b-b"/><path class="hoaf6nbhv"/></g>`,
		"fallback": "fmicon:radar-2-duotone",
	});
}

export default Component;
