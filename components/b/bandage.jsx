import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yd_grxk2v.css';
import '../../css/w/w6thfvbcy.css';
import '../../css/i/i2ux17led.css';
import '../../css/h/hji2tgb1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="yd_grxk2v"/><path class="w6thfvbcy wm-shine"/><path class="i2ux17led wm-k"/><path class="hji2tgb1x wm-a"/></g>`,
		"fallback": "withicons-kawaii:bandage",
	});
}

export default Component;
