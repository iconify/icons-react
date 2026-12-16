import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xlpj3sb5t.css';
import '../../css/n/nkim8cbjd.css';
import '../../css/x/xh3r_s_oh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wm-k xlpj3sb5t"/><path class="nkim8cbjd wm-a"/><path class="wm-deco xh3r_s_oh"/></g>`,
		"fallback": "withicons-kawaii:text-quote",
	});
}

export default Component;
