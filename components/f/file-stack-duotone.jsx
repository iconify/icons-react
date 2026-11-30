import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/t/twybrn3tn.css';
import '../../css/f/fm8rfubsf.css';
import '../../css/r/rc-f9_wgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="twybrn3tn"/><path class="fm8rfubsf"/><path class="rc-f9_wgk"/></g>`,
		"fallback": "kineticons:file-stack-duotone",
	});
}

export default Component;
