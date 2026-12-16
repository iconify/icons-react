import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qvvegsb7u.css';
import '../../css/e/erlcazbwp.css';
import '../../css/p/pg42j3b3c.css';
import '../../css/l/l46-o1bsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qvvegsb7u"/><path class="erlcazbwp wm-k"/><path class="pg42j3b3c wm-k"/><path class="l46-o1bsu wm-a"/></g>`,
		"fallback": "withicons:hot-dog-sketch",
	});
}

export default Component;
