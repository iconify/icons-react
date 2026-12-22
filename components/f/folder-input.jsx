import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f5-jdub1f.css';
import '../../css/c/cg2ufvbgk.css';
import '../../css/w/wzrgy5b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="f5-jdub1f"/><path class="cg2ufvbgk"/><path class="wzrgy5b8x"/></g>`,
		"fallback": "matita:folder-input",
	});
}

export default Component;
