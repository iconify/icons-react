import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mfgbmlb5h.css';
import '../../css/z/zgg0azlly.css';
import '../../css/x/xskwf3b6q.css';
import '../../css/c/cctzrl-0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="mfgbmlb5h"/><path class="wm-k zgg0azlly"/><path class="wm-a xskwf3b6q"/><path class="cctzrl-0g wm-deco"/></g>`,
		"fallback": "withicons-kawaii:atom",
	});
}

export default Component;
