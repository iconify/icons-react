import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/d/dzdpzwe4o.css';
import '../../css/h/hidkiybkb.css';
import '../../css/l/lmrrugb2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="dzdpzwe4o"/><path class="hidkiybkb"/><path class="lmrrugb2t"/></g>`,
		"fallback": "kineticons:app-window-mac-duotone",
	});
}

export default Component;
