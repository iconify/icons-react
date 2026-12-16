import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iqhowlbng.css';
import '../../css/x/xkeillblx.css';
import '../../css/w/wska7r8eu.css';
import '../../css/q/qkm5btbxc.css';
import '../../css/n/nyjp8k-fi.css';
import '../../css/f/fro27654v.css';
import '../../css/k/k6e04kb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="iqhowlbng"/><path class="wm-k xkeillblx"/><path class="wm-a wska7r8eu"/><path class="qkm5btbxc wm-s"/><path class="nyjp8k-fi wm-k"/><path class="fro27654v wm-a"/><path class="k6e04kb6w wm-s"/></g>`,
		"fallback": "withicons:keyboard-off-sketch",
	});
}

export default Component;
