import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/qrplyac2j.css';
import '../../css/f/f6_l7db_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="qrplyac2j"/><path class="f6_l7db_s wm-s"/></g>`,
		"fallback": "withicons:image-up-solid",
	});
}

export default Component;
