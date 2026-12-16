import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/we0cscb5s.css';
import '../../css/u/uuemf5b4a.css';
import '../../css/t/tx5lvgbjz.css';
import '../../css/v/v6z8bog0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="we0cscb5s wm-k"/><path class="uuemf5b4a wm-a"/><path class="tx5lvgbjz wm-k"/><path class="v6z8bog0b wm-a"/></g>`,
		"fallback": "withicons:scan-line-sketch",
	});
}

export default Component;
