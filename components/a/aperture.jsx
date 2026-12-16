import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a5bhd2t3h.css';
import '../../css/o/o1xkpzb8n.css';
import '../../css/b/bb-8a6yku.css';
import '../../css/c/c2ct5cb_j.css';
import '../../css/n/n6c8qh2vq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a5bhd2t3h"/><path class="o1xkpzb8n"/><path class="bb-8a6yku wm-shine"/><path class="c2ct5cb_j wm-k"/><path class="n6c8qh2vq wm-a"/></g>`,
		"fallback": "withicons-kawaii:aperture",
	});
}

export default Component;
