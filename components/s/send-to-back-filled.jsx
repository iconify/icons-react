import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j0aojumtj.css';
import '../../css/b/b74iemb1y.css';
import '../../css/w/w-vxe_bbe.css';
import '../../css/i/i7axjte4a.css';
import '../../css/w/wdgjwkoiq.css';
import '../../css/j/j24ug9umv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j0aojumtj"/><path class="b74iemb1y"/><path class="w-vxe_bbe"/><path class="i7axjte4a"/><path class="wdgjwkoiq"/><path class="j24ug9umv"/></g>`,
		"fallback": "kineticons:send-to-back-filled",
	});
}

export default Component;
