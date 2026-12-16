import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xj-07jblj.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/l/lglz-q94y.css';
import '../../css/n/nhp8sybzr.css';
import '../../css/x/xd2ay6b-g.css';
import '../../css/w/w7xyvhk2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xj-07jblj"/><path class="o7-ag87sb wm-deco"/><path class="lglz-q94y wm-deco"/><path class="nhp8sybzr wm-k"/><path class="wm-a xd2ay6b-g"/><path class="w7xyvhk2d wm-k"/></g>`,
		"fallback": "withicons:circle-check-big-blueprint",
	});
}

export default Component;
