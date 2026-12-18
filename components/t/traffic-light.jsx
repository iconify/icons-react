import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vbxk5xbzm.css';
import '../../css/u/uaeqerwdh.css';
import '../../css/d/det241qwk.css';
import '../../css/f/fd7g6ab9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vbxk5xbzm"/><path class="uaeqerwdh"/><path class="det241qwk"/><path class="fd7g6ab9a"/></g>`,
		"fallback": "kubai-line:traffic-light",
	});
}

export default Component;
