import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y-g_g4b8l.css';
import '../../css/x/xxx79jc4g.css';
import '../../css/k/kws01ybgd.css';
import '../../css/b/bbn4utboj.css';
import '../../css/t/to_nw948c.css';
import '../../css/z/zijfqytte.css';
import '../../css/s/sagw4mbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="y-g_g4b8l"/><path class="wm-k xxx79jc4g"/><path class="kws01ybgd wm-a"/><path class="bbn4utboj wm-s"/><path class="to_nw948c wm-k"/><path class="wm-a zijfqytte"/><path class="sagw4mbsz wm-s"/></g>`,
		"fallback": "withicons:users-x-sketch",
	});
}

export default Component;
