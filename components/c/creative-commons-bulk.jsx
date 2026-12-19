import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ov8ft_b9o.css';
import '../../css/e/eanq_7dvb.css';
import '../../css/o/o5y31wb6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ov8ft_b9o"/><path class="eanq_7dvb"/><path class="o5y31wb6p"/></g>`,
		"fallback": "fmicon:creative-commons-bulk",
	});
}

export default Component;
