import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l92gp4bum.css';
import '../../css/z/z9vr9h_pj.css';
import '../../css/i/ioj7ebcrm.css';
import '../../css/z/zvvgk2bpg.css';
import '../../css/q/qlyikacvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l92gp4bum"/><path class="wm-shine z9vr9h_pj"/><path class="ioj7ebcrm wm-k"/><path class="wm-a zvvgk2bpg"/><path class="qlyikacvr wm-deco"/></g>`,
		"fallback": "withicons-kawaii:wreath",
	});
}

export default Component;
