import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hcx8lvngv.css';
import '../../css/y/yjl3e3ymu.css';
import '../../css/j/jmro34w7e.css';
import '../../css/f/fsv7g_bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hcx8lvngv"/><path class="yjl3e3ymu"/><path class="jmro34w7e"/><path class="fsv7g_bbj"/></g>`,
		"fallback": "kineticons:square-arrow-out-down-left-duotone",
	});
}

export default Component;
