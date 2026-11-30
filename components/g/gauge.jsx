import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/poa8_89gy.css';
import '../../css/j/j54a9obnt.css';
import '../../css/y/ysluqfg-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="poa8_89gy"/><path class="j54a9obnt"/><path class="ysluqfg-a"/></g>`,
		"fallback": "kubai-line:gauge",
	});
}

export default Component;
