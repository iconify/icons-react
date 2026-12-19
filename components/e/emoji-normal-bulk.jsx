import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/s/skvdzbm-e.css';
import '../../css/a/ad0gtacjj.css';
import '../../css/f/f2km7trnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="skvdzbm-e"/><path class="ad0gtacjj"/><path class="f2km7trnf"/></g>`,
		"fallback": "fmicon:emoji-normal-bulk",
	});
}

export default Component;
