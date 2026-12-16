import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uld4dgb9e.css';
import '../../css/x/xhta_8bqb.css';
import '../../css/n/n6hprj6li.css';
import '../../css/g/gc_i0195n.css';
import '../../css/v/vk768i-fn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uld4dgb9e"/><path class="xhta_8bqb"/><path class="n6hprj6li wm-shine"/><path class="gc_i0195n wm-k"/><path class="vk768i-fn wm-a"/></g>`,
		"fallback": "withicons-kawaii:tent",
	});
}

export default Component;
