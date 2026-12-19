import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d13kgeb8j.css';
import '../../css/t/tc8yy4hyd.css';
import '../../css/i/iowij6wix.css';
import '../../css/z/zd29bh-tn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d13kgeb8j"/><path class="tc8yy4hyd"/><path class="iowij6wix"/><path class="zd29bh-tn"/></g>`,
		"fallback": "fmicon:hashtag-programing-outline",
	});
}

export default Component;
