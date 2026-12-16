import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qpun4616z.css';
import '../../css/w/wu6jc3b7c.css';
import '../../css/k/kknpy4b9l.css';
import '../../css/q/qn571nbzo.css';
import '../../css/q/q-adgvbdx.css';
import '../../css/r/rrblyab6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="qpun4616z"/><path class="wu6jc3b7c"/><path class="kknpy4b9l wm-shine"/><path class="qn571nbzo wm-k"/><path class="q-adgvbdx wm-a"/><path class="rrblyab6q wm-deco"/></g>`,
		"fallback": "withicons-kawaii:newspaper",
	});
}

export default Component;
