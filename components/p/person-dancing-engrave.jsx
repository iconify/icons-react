import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ez7qihu8t.css';
import '../../css/y/y5syv9din.css';
import '../../css/o/oaylbpb2i.css';
import '../../css/f/fi_j6h08t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ez7qihu8t"/><path class="wm-shadow y5syv9din"/><path class="oaylbpb2i"/><path class="fi_j6h08t wm-k"/></g>`,
		"fallback": "withicons:person-dancing-engrave",
	});
}

export default Component;
