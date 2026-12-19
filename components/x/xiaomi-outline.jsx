import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lnk-hdbdc.css';
import '../../css/j/jf9gghqpd.css';
import '../../css/m/mceunizds.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lnk-hdbdc"/><path class="jf9gghqpd"/><path class="mceunizds"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:xiaomi-outline",
	});
}

export default Component;
