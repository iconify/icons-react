import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/s/skvdzbm-e.css';
import '../../css/a/ad0gtacjj.css';
import '../../css/x/xx4v_6s5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="skvdzbm-e"/><path class="ad0gtacjj"/><path class="xx4v_6s5d"/></g>`,
		"fallback": "fmicon:emoji-normal-outline",
	});
}

export default Component;
