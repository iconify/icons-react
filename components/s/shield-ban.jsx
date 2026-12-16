import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/y/yitmfbbhy.css';
import '../../css/a/av5iwnbat.css';
import '../../css/b/bj21t_byz.css';
import '../../css/g/g3zurp4zq.css';
import '../../css/j/j-3zvgbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGFXzhPeEy" x1="10" x2="14" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k yitmfbbhy"/><path class="av5iwnbat wm-deco"/><path class="bj21t_byz wm-k"/><path fill="url(#SVGFXzhPeEy)" class="g3zurp4zq wm-k"/><path class="j-3zvgbba wm-shadow"/></g>`,
		"fallback": "withicons-valentine:shield-ban",
	});
}

export default Component;
