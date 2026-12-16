import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a7m_07bir.css';
import '../../css/w/w85cbuejr.css';
import '../../css/s/svkbafq6a.css';
import '../../css/a/ak3f9-bfo.css';
import '../../css/k/k265xlbvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a7m_07bir"/><path class="w85cbuejr wm-shine"/><path class="svkbafq6a wm-k"/><path class="ak3f9-bfo wm-a"/><path class="k265xlbvg wm-s"/></g>`,
		"fallback": "withicons-kawaii:banknote-arrow-up",
	});
}

export default Component;
