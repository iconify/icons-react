import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fi77tyqtu.css';
import '../../css/h/hgqrfvbot.css';
import '../../css/d/dptrulttd.css';
import '../../css/j/je14mu6df.css';
import '../../css/c/cj3h86s8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="fi77tyqtu"/><path class="hgqrfvbot wm-shine"/><path class="dptrulttd wm-k"/><path class="je14mu6df wm-a"/><path class="cj3h86s8z wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sliders-horizontal",
	});
}

export default Component;
