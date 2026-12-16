import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i46krnb5l.css';
import '../../css/m/mpe1avbbt.css';
import '../../css/m/mji82gbpb.css';
import '../../css/r/rzipgobzs.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="i46krnb5l"/><path class="mpe1avbbt wm-shine"/><path class="mji82gbpb wm-k"/><path class="rzipgobzs wm-a"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:hard-hat",
	});
}

export default Component;
