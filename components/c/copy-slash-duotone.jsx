import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/n/ne-p1xbst.css';
import '../../css/z/zlf7r1kic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pn1hbltyw"/><path class="ne-p1xbst"/><path class="pn1hbltyw"/><path class="zlf7r1kic"/></g>`,
		"fallback": "kineticons:copy-slash-duotone",
	});
}

export default Component;
