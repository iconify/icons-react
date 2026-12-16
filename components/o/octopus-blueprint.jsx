import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/ym7rtdb2q.css';
import '../../css/m/m68ec4e5d.css';
import '../../css/h/hqpl95b_p.css';
import '../../css/l/lwt_lvh3g.css';
import '../../css/n/n8fwa2wyn.css';
import '../../css/j/jw17i7vrh.css';
import '../../css/y/yci3cwkvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco ym7rtdb2q"/><path class="m68ec4e5d wm-deco"/><path class="hqpl95b_p wm-deco"/><path class="lwt_lvh3g wm-k"/><circle class="n8fwa2wyn wm-k"/><circle class="jw17i7vrh wm-k"/><path class="wm-a yci3cwkvr"/></g>`,
		"fallback": "withicons:octopus-blueprint",
	});
}

export default Component;
