import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a-ap2ibub.css';
import '../../css/c/cn-i1d4tb.css';
import '../../css/g/giqs3ccgb.css';
import '../../css/q/q3m_v9bwz.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a-ap2ibub"/><path class="cn-i1d4tb wm-shine"/><path class="giqs3ccgb wm-k"/><path class="q3m_v9bwz wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:trash-2",
	});
}

export default Component;
