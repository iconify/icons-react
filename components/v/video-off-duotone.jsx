import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xwt83kg1x.css';
import '../../css/l/lhvzw3bre.css';
import '../../css/g/gb680j7bo.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xwt83kg1x"/><path class="lhvzw3bre"/><path class="gb680j7bo"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:video-off-duotone",
	});
}

export default Component;
