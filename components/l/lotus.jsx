import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i86pdjbda.css';
import '../../css/y/y63641-0b.css';
import '../../css/t/t7dl5d02m.css';
import '../../css/x/xc0d1y12v.css';
import '../../css/k/k4qqhxgzb.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="i86pdjbda"/><path class="wm-shine y63641-0b"/><path class="t7dl5d02m wm-k"/><path class="wm-a xc0d1y12v"/><path class="k4qqhxgzb wm-s"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:lotus",
	});
}

export default Component;
