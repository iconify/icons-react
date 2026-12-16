import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rro71smne.css';
import '../../css/x/xsvfc_bgs.css';
import '../../css/o/occzvhbea.css';
import '../../css/y/ymru9nbiq.css';
import '../../css/x/xmeyq1bss.css';
import '../../css/l/lisx4xbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="rro71smne"/><path class="wm-shine xsvfc_bgs"/><path class="occzvhbea wm-k"/><path class="wm-a ymru9nbiq"/><path class="wm-s xmeyq1bss"/><path class="lisx4xbvx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:siren",
	});
}

export default Component;
