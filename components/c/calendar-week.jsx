import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/t/tulicpp7f.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/j/jtt3eemwv.css';
import '../../css/f/f1u4vcbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="wy_vpedxn"/><path class="tulicpp7f"/><path class="tr3frx9dn"/><path class="jtt3eemwv"/><path class="f1u4vcbye"/></g>`,
		"fallback": "kubai-line:calendar-week",
	});
}

export default Component;
