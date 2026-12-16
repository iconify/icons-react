import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xx73ektwa.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/g/gd3-xcban.css';
import '../../css/u/ul2xogpjb.css';
import '../../css/z/z8d5z4v8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xx73ektwa"/><path class="cf3uzcrzx wm-deco"/><path class="gd3-xcban wm-deco"/><path class="ul2xogpjb wm-deco"/><path class="wm-k z8d5z4v8q"/></g>`,
		"fallback": "withicons:chart-funnel-blueprint",
	});
}

export default Component;
