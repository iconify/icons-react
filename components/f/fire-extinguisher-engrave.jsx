import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xdb1rabvl.css';
import '../../css/c/cyoc2lpaj.css';
import '../../css/u/uc4yfvbua.css';
import '../../css/z/zr6vzm8_u.css';
import '../../css/e/ehw52hb0i.css';
import '../../css/g/ge7ppybhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k xdb1rabvl"/><path class="cyoc2lpaj wm-a"/><path class="uc4yfvbua wm-shadow"/><path class="wm-k zr6vzm8_u"/><path class="ehw52hb0i wm-k"/><path class="ge7ppybhh wm-a"/></g>`,
		"fallback": "withicons:fire-extinguisher-engrave",
	});
}

export default Component;
