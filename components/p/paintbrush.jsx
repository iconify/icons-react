import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f_za3zbua.css';
import '../../css/r/rxm9towkz.css';
import '../../css/s/s_rb04b6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f_za3zbua"/><path class="rxm9towkz"/><path class="s_rb04b6a"/></g>`,
		"fallback": "kubai-line:paintbrush",
	});
}

export default Component;
