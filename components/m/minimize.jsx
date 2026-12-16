import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xuk00fjhh.css';
import '../../css/x/xp-76cptm.css';
import '../../css/a/ahn-2ppoh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wm-k xuk00fjhh"/><path class="wm-a xp-76cptm"/><path class="ahn-2ppoh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:minimize",
	});
}

export default Component;
