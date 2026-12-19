import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w0jz75bnn.css';
import '../../css/n/nn8pagblv.css';
import '../../css/x/xp8du69qo.css';
import '../../css/b/bp5w1_5wr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w0jz75bnn"/><path class="nn8pagblv"/><path class="xp8du69qo"/><path class="bp5w1_5wr"/></g>`,
		"fallback": "fmicon:save-add-outline",
	});
}

export default Component;
