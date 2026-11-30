import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wituzdbhe.css';
import '../../css/f/fx610dbwq.css';
import '../../css/a/aunlrqaiq.css';
import '../../css/k/kkp-are8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wituzdbhe"/><path class="fx610dbwq"/><path class="aunlrqaiq"/><path class="kkp-are8u"/></g>`,
		"fallback": "kineticons:book-copy-duotone",
	});
}

export default Component;
