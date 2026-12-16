import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ea0lwhj5k.css';
import '../../css/m/mrfr6nbnp.css';
import '../../css/w/wyxvodmdf.css';
import '../../css/z/znwzmgqsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ea0lwhj5k"/><path class="mrfr6nbnp wm-shine"/><path class="wm-k wyxvodmdf"/><path class="wm-a znwzmgqsr"/></g>`,
		"fallback": "withicons-kawaii:building-2",
	});
}

export default Component;
