import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/m/mw6_31bui.css';
import '../../css/o/ohhz_s35v.css';
import '../../css/m/m31w0iavn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="mw6_31bui"/><path class="ohhz_s35v"/><path class="m31w0iavn"/></g>`,
		"fallback": "kineticons:file-type-duotone",
	});
}

export default Component;
