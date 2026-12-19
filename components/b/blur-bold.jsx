import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/to0eggbtd.css';
import '../../css/b/ba661bblb.css';
import '../../css/a/ap4_ec37m.css';
import '../../css/v/vgk6ozwml.css';
import '../../css/e/emfdt7hum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="to0eggbtd"/><path class="ba661bblb"/><path class="ap4_ec37m"/><path class="vgk6ozwml"/><path class="emfdt7hum"/></g>`,
		"fallback": "fmicon:blur-bold",
	});
}

export default Component;
