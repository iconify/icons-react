import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/w5cor1b9v.css';
import '../../css/s/ss26grbmn.css';
import '../../css/y/y53klhbdo.css';
import '../../css/n/najzf1b2f.css';
import '../../css/l/lww2n5w9y.css';
import '../../css/b/bryi61b9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="w5cor1b9v wm-k"/><path class="ss26grbmn wm-a"/><path class="wm-shadow y53klhbdo"/><path class="najzf1b2f wm-a"/><path class="lww2n5w9y wm-k"/><circle class="bryi61b9i wm-k"/></g>`,
		"fallback": "withicons:vacuum-engrave",
	});
}

export default Component;
