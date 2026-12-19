import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/idxrnobaz.css';
import '../../css/x/xd59u2nsf.css';
import '../../css/a/azr1crbxq.css';
import '../../css/y/yod3wcc8u.css';
import '../../css/e/em9ob-c2w.css';
import '../../css/l/lnr0dm35i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="idxrnobaz"/><path class="xd59u2nsf"/><path class="azr1crbxq"/><path class="yod3wcc8u"/><path class="em9ob-c2w"/><path class="lnr0dm35i"/></g>`,
		"fallback": "fmicon:people-outline",
	});
}

export default Component;
