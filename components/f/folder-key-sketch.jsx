import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ek9zikb0i.css';
import '../../css/g/g0wiy9bin.css';
import '../../css/g/gu5o-9bln.css';
import '../../css/h/hbdkl23nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ek9zikb0i"/><path class="g0wiy9bin wm-a"/><path class="gu5o-9bln wm-k"/><path class="hbdkl23nn wm-a"/></g>`,
		"fallback": "withicons:folder-key-sketch",
	});
}

export default Component;
