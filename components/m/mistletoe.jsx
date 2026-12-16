import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dcwbtvbrj.css';
import '../../css/t/tbee64bkn.css';
import '../../css/q/qcnnpn12j.css';
import '../../css/w/w_73e--0u.css';
import '../../css/h/hmzgd_aeu.css';
import '../../css/y/y0l-tvb_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dcwbtvbrj"/><path class="tbee64bkn wm-shine"/><path class="qcnnpn12j wm-k"/><path class="w_73e--0u wm-k"/><path class="hmzgd_aeu wm-s"/><path class="wm-s y0l-tvb_c"/></g>`,
		"fallback": "withicons-kawaii:mistletoe",
	});
}

export default Component;
