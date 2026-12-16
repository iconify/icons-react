import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hltx1b25m.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lr6xr698g.css';
import '../../css/j/jwnzolaoe.css';
import '../../css/x/xkvl5huhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hltx1b25m secondary"/><g class="dt0cm9dhy primary"><path class="lr6xr698g"/><path class="jwnzolaoe"/><path class="xkvl5huhg"/></g>`,
		"fallback": "iconaut:terminal-record-duo",
	});
}

export default Component;
