import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/y1es6r20p.css';
import '../../css/c/cstfvje5m.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/t/t4tlsl16h.css';
import '../../css/t/titk1e5bq.css';
import '../../css/q/qennxz9ny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco y1es6r20p"/><path class="cstfvje5m wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="t4tlsl16h wm-k"/><path class="titk1e5bq wm-a"/><path class="qennxz9ny wm-k"/></g>`,
		"fallback": "withicons:map-pinned-blueprint",
	});
}

export default Component;
