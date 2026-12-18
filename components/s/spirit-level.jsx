import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uaho2hgye.css';
import '../../css/v/vsk4_2r2b.css';
import '../../css/v/v6gsgybls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uaho2hgye"/><path class="vsk4_2r2b"/><path class="v6gsgybls"/></g>`,
		"fallback": "kubai-line:spirit-level",
	});
}

export default Component;
