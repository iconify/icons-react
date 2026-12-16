import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mjoet6b8u.css';
import '../../css/x/xyokaxplz.css';
import '../../css/i/insirabrg.css';
import '../../css/v/vegwrobdk.css';
import '../../css/y/yy3ouiefo.css';
import '../../css/g/gaetibhhx.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="mjoet6b8u wm-shadow"/><path class="xyokaxplz"/><path class="insirabrg"/><path class="vegwrobdk"/><path class="yy3ouiefo"/><path class="gaetibhhx"/><path class="v0eyaibau wm-s"/></g>`,
		"fallback": "withicons-retro:keyboard-off",
	});
}

export default Component;
