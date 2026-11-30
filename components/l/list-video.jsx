import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rwa6vjbzp.css';
import '../../css/d/dqfn_wbqb.css';
import '../../css/f/f9n50jb9e.css';
import '../../css/b/b8tr_hbwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rwa6vjbzp"/><path class="dqfn_wbqb"/><path class="f9n50jb9e"/><path class="b8tr_hbwh"/></g>`,
		"fallback": "kubai-line:list-video",
	});
}

export default Component;
