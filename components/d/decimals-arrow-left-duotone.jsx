import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/my4_q3l2t.css';
import '../../css/f/f24knubcv.css';
import '../../css/x/x17ka6xqt.css';
import '../../css/f/f23-nywoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="my4_q3l2t"/><path class="f24knubcv"/><path class="x17ka6xqt"/><path class="f23-nywoq"/></g>`,
		"fallback": "kineticons:decimals-arrow-left-duotone",
	});
}

export default Component;
