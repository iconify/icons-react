import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k_lo46bdk.css';
import '../../css/b/b97rare4h.css';
import '../../css/j/jibr4pb3h.css';
import '../../css/b/bhbsdhb0m.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="k_lo46bdk"/><path class="b97rare4h wm-shine"/><path class="jibr4pb3h wm-k"/><path class="bhbsdhb0m wm-a"/><path class="wb3c7x6fa wm-deco"/></g>`,
		"fallback": "withicons-kawaii:hammer",
	});
}

export default Component;
