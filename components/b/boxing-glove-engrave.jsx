import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a79ovi6qg.css';
import '../../css/c/c1qiqgbnp.css';
import '../../css/i/ixr6mvb1w.css';
import '../../css/a/abs7q3r7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="a79ovi6qg wm-k"/><path class="c1qiqgbnp wm-shadow"/><path class="ixr6mvb1w wm-k"/><path class="abs7q3r7t wm-a"/></g>`,
		"fallback": "withicons:boxing-glove-engrave",
	});
}

export default Component;
