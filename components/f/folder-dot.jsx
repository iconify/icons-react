import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wmwlhpb2j.css';
import '../../css/l/l-v4lob2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wmwlhpb2j"/><path class="l-v4lob2p"/></g>`,
		"fallback": "matita:folder-dot",
	});
}

export default Component;
