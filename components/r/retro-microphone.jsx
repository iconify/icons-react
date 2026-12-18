import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yur-fc_bt.css';
import '../../css/t/tm5yplbsn.css';
import '../../css/b/ban3khbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yur-fc_bt"/><path class="tm5yplbsn"/><line x1="12" x2="12" y1="13.75" y2="17.25"/><path class="ban3khbqi"/></g>`,
		"fallback": "nodo:retro-microphone",
	});
}

export default Component;
