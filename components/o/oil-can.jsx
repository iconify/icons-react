import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bpzfscciw.css';
import '../../css/y/ypzud7bod.css';
import '../../css/j/j2to-mbpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bpzfscciw"/><path class="ypzud7bod"/><path class="j2to-mbpw"/></g>`,
		"fallback": "kubai-line:oil-can",
	});
}

export default Component;
