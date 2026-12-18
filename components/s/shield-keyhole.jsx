import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vrru0qblr.css';
import '../../css/j/j_yd98bfw.css';
import '../../css/z/ziz0o5big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vrru0qblr"/><path class="j_yd98bfw"/><path class="ziz0o5big"/></g>`,
		"fallback": "kubai-line:shield-keyhole",
	});
}

export default Component;
