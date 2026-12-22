import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ooivfpnjw.css';
import '../../css/x/xb0xbac-i.css';
import '../../css/g/g65b0npqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ooivfpnjw"/><path class="xb0xbac-i"/><path class="g65b0npqg"/></g>`,
		"fallback": "matita:folder-x",
	});
}

export default Component;
