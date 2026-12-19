import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/geh1e67-l.css';
import '../../css/r/r6sjyactp.css';
import '../../css/s/s625zab_u.css';
import '../../css/s/sp0wl-b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="geh1e67-l"/><path class="r6sjyactp"/><path class="s625zab_u"/><path class="sp0wl-b6v"/></g>`,
		"fallback": "fmicon:stellar-xlm",
	});
}

export default Component;
