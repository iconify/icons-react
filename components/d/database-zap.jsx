import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pw740acev.css';
import '../../css/s/sorx65oah.css';
import '../../css/y/yxe2x3hho.css';
import '../../css/q/q981xf6mm.css';
import '../../css/u/uxj7px65q.css';
import '../../css/q/qn1ya067h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="pw740acev"/><path class="sorx65oah"/><path class="yxe2x3hho"/><path class="q981xf6mm"/><path class="uxj7px65q"/><path class="qn1ya067h"/></g>`,
		"fallback": "matita:database-zap",
	});
}

export default Component;
