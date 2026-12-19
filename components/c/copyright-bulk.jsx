import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ov8ft_b9o.css';
import '../../css/a/ad3d3bb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ov8ft_b9o"/><path class="ad3d3bb7g"/></g>`,
		"fallback": "fmicon:copyright-bulk",
	});
}

export default Component;
