import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hlr4q8bwe.css';
import '../../css/e/etx0n8bnk.css';
import '../../css/h/hl41igbbo.css';
import '../../css/l/l0kkv4bte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hlr4q8bwe"/><path class="etx0n8bnk"/><path class="hl41igbbo"/><path class="l0kkv4bte"/></g>`,
		"fallback": "kineticons:arrow-up-right-duotone",
	});
}

export default Component;
