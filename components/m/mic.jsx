import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/llpd8wblk.css';
import '../../css/q/q30okt2gg.css';
import '../../css/a/a7av0mkgx.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="llpd8wblk"/><path class="q30okt2gg"/><path class="a7av0mkgx"/></g>`,
		"fallback": "kubai-duotone:mic",
	});
}

export default Component;
