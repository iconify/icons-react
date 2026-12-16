import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/spv43ubzw.css';
import '../../css/m/ma81ifbck.css';
import '../../css/z/zxdotgb4k.css';
import '../../css/t/trxvzcgao.css';
import '../../css/q/q8hbiuuzf.css';
import '../../css/w/wa961snok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="spv43ubzw wm-shadow"/><path class="ma81ifbck"/><path class="zxdotgb4k"/><path class="trxvzcgao"/><path class="q8hbiuuzf"/><path class="wa961snok"/></g>`,
		"fallback": "withicons-retro:avatar-dino",
	});
}

export default Component;
