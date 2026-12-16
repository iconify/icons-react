import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sivfj3bof.css';
import '../../css/h/heste0hfq.css';
import '../../css/r/rxq35ob1r.css';
import '../../css/n/nxxpsub0e.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="sivfj3bof"/><path class="heste0hfq wm-shine"/><path class="rxq35ob1r wm-k"/><path class="nxxpsub0e wm-s"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:music-off",
	});
}

export default Component;
