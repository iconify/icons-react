import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_thyab9e.css';
import '../../css/x/xev8vlbhy.css';
import '../../css/o/ow86d7rmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t_thyab9e"/><path class="xev8vlbhy"/><path class="ow86d7rmj"/></g>`,
		"fallback": "fmicon:hashtag-up-bold",
	});
}

export default Component;
