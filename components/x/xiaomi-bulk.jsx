import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/l/lnk-hdbdc.css';
import '../../css/j/jf9gghqpd.css';
import '../../css/m/mceunizds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="lnk-hdbdc"/><path class="jf9gghqpd"/><path class="mceunizds"/></g>`,
		"fallback": "fmicon:xiaomi-bulk",
	});
}

export default Component;
