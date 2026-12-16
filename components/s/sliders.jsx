import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/epc-33btb.css';
import '../../css/r/rrlh8rx3k.css';
import '../../css/b/btx7f2bco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="epc-33btb wm-k"/><path class="rrlh8rx3k wm-a"/><path class="btx7f2bco wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sliders",
	});
}

export default Component;
