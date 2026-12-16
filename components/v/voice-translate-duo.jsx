import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w7665acpo.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mly9m2b5f.css';
import '../../css/w/wcp4955bx.css';
import '../../css/c/chg_2-b8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary w7665acpo"/><g class="dt0cm9dhy primary"><path class="mly9m2b5f"/><path class="wcp4955bx"/><path class="chg_2-b8m"/></g>`,
		"fallback": "iconaut:voice-translate-duo",
	});
}

export default Component;
