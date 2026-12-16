import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lfk5iybec.css';
import '../../css/h/htm30dbpz.css';
import '../../css/m/mq95f_bbk.css';
import '../../css/q/qopt73tiq.css';
import '../../css/n/npisoxbxp.css';
import '../../css/z/zkjcm-oxj.css';
import '../../css/r/re10ybczc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lfk5iybec wm-shadow"/><path class="htm30dbpz wm-k"/><path class="mq95f_bbk wm-k"/><path class="qopt73tiq wm-k"/><path class="npisoxbxp wm-k"/><path class="wm-k zkjcm-oxj"/><path class="re10ybczc wm-shine"/>`,
		"fallback": "withicons-pastel:arrow-down-up",
	});
}

export default Component;
