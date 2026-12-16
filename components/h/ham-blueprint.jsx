import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/swd5e1inb.css';
import '../../css/q/qmauy_88m.css';
import '../../css/v/vz09w3i-x.css';
import '../../css/x/xle7bhvch.css';
import '../../css/w/w0ztjqb6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="swd5e1inb wm-deco"/><path class="qmauy_88m wm-deco"/><path class="vz09w3i-x wm-k"/><path class="wm-k xle7bhvch"/><path class="w0ztjqb6k wm-a"/></g>`,
		"fallback": "withicons:ham-blueprint",
	});
}

export default Component;
