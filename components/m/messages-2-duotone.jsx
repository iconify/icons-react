import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/h09j3j1ip.css';
import '../../css/s/sqxxueb5v.css';
import '../../css/u/u9y1brb8w.css';
import '../../css/m/mgrustk9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="h09j3j1ip"/><path class="sqxxueb5v"/></g><path class="u9y1brb8w"/><path class="mgrustk9u"/></g>`,
		"fallback": "fmicon:messages-2-duotone",
	});
}

export default Component;
