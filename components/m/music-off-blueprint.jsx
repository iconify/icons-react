import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/g_07izbbc.css';
import '../../css/h/hapjwq37x.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/m/mun9hpbeu.css';
import '../../css/v/v3uzkxb0u.css';
import '../../css/q/q71xzgbmm.css';
import '../../css/d/d6b7dubbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="g_07izbbc wm-deco"/><path class="hapjwq37x wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="mun9hpbeu wm-k"/><path class="v3uzkxb0u wm-s"/><path class="q71xzgbmm wm-k"/><path class="d6b7dubbd wm-s"/></g>`,
		"fallback": "withicons:music-off-blueprint",
	});
}

export default Component;
