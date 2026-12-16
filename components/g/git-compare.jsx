import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/h8nzk_guz.css';
import '../../css/w/wh1c07b-i.css';
import '../../css/v/vekmjfbde.css';
import '../../css/s/s19z4cbjw.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="h8nzk_guz"/><path class="wh1c07b-i wm-shine"/><path class="vekmjfbde wm-k"/><path class="s19z4cbjw wm-a"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:git-compare",
	});
}

export default Component;
