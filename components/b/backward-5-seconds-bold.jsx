import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agbujlbhd.css';
import '../../css/g/gzk81kbmf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="agbujlbhd"/><path class="gzk81kbmf"/></g>`,
		"fallback": "fmicon:backward-5-seconds-bold",
	});
}

export default Component;
