import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/gmzk5te9p.css';
import '../../css/x/x3508ybxe.css';
import '../../css/m/mee3dzblk.css';
import '../../css/b/bw9th_b5s.css';
import '../../css/r/r4sm4sb7i.css';
import '../../css/i/iwpw4sbzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="gmzk5te9p wm-deco"/><path class="wm-deco x3508ybxe"/><path class="mee3dzblk wm-deco"/><path class="bw9th_b5s wm-k"/><path class="r4sm4sb7i wm-a"/><path class="iwpw4sbzk wm-k"/></g>`,
		"fallback": "withicons:drafting-compass-blueprint",
	});
}

export default Component;
