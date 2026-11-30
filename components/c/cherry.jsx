import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xrdve4bnt.css';
import '../../css/t/t4oaxnbys.css';
import '../../css/a/agiu-ccls.css';
import '../../css/i/i7lkcp-me.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xrdve4bnt"/><path class="t4oaxnbys"/><path class="agiu-ccls"/><path class="i7lkcp-me"/></g>`,
		"fallback": "kubai-line:cherry",
	});
}

export default Component;
