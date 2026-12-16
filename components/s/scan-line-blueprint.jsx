import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/w0getdboi.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/v/vkn5_ac_i.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/l/lvenwvbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="w0getdboi wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="vkn5_ac_i wm-k"/><path class="wm-a x26a8iq1c"/><path class="lvenwvbyo wm-k"/></g>`,
		"fallback": "withicons:scan-line-blueprint",
	});
}

export default Component;
