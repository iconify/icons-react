import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g8dyo8bbq.css';
import '../../css/x/xj2nvnm5f.css';
import '../../css/p/prjaf6blo.css';
import '../../css/o/o_b695bdx.css';
import '../../css/k/k6c3mtgma.css';
import '../../css/r/rbxzdccul.css';
import '../../css/c/cn7uazbij.css';
import '../../css/h/hh02tz73t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g8dyo8bbq"/><path class="xj2nvnm5f"/><path class="prjaf6blo"/><path class="o_b695bdx"/><path class="k6c3mtgma"/><path class="rbxzdccul"/><path class="cn7uazbij"/><path class="hh02tz73t"/></g>`,
		"fallback": "kineticons:timer-reset-duotone",
	});
}

export default Component;
