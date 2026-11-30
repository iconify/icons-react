import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s5nimzbkn.css';
import '../../css/e/ebfe2acus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s5nimzbkn"/><path class="ebfe2acus"/></g>`,
		"fallback": "kineticons:letter-i-duotone",
	});
}

export default Component;
