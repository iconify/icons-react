import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yfjtd7bwe.css';
import '../../css/a/at5khsshs.css';
import '../../css/w/w63kddbyp.css';
import '../../css/m/mti16y02z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k yfjtd7bwe"/><path class="at5khsshs wm-shadow"/><path class="w63kddbyp wm-k"/><path class="mti16y02z wm-a"/></g>`,
		"fallback": "withicons:avocado-engrave",
	});
}

export default Component;
