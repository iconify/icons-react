import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qnevb1bzt.css';
import '../../css/l/ldhupdb9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qnevb1bzt"/><path class="ldhupdb9q"/></g>`,
		"fallback": "withicons:pretzel-sketch",
	});
}

export default Component;
