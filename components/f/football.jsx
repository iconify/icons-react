import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dvjdoibep.css';
import '../../css/z/zsyta39ez.css';
import '../../css/h/ho0aiibkb.css';
import '../../css/k/k0okix8za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dvjdoibep"/><path class="wm-shine zsyta39ez"/><path class="ho0aiibkb wm-k"/><path class="k0okix8za wm-a"/></g>`,
		"fallback": "withicons-kawaii:football",
	});
}

export default Component;
