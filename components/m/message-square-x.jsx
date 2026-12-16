import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yngcailry.css';
import '../../css/k/kmf8aebcr.css';
import '../../css/c/cuqbsnb2e.css';
import '../../css/d/dh_wih_nf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="yngcailry"/><path class="kmf8aebcr wm-shine"/><path class="cuqbsnb2e wm-k"/><path class="dh_wih_nf wm-a"/></g>`,
		"fallback": "withicons-kawaii:message-square-x",
	});
}

export default Component;
