import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/o7qhtactx.css';
import '../../css/l/lllogccpz.css';
import '../../css/u/u4yrzu1mv.css';
import '../../css/r/rbm41o1un.css';
import '../../css/n/nkiktfbzc.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="o7qhtactx"/><path class="lllogccpz"/><path class="u4yrzu1mv wm-shine"/><path class="rbm41o1un wm-k"/><path class="nkiktfbzc wm-a"/><path class="e78k15v9f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:file-search",
	});
}

export default Component;
