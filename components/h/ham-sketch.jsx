import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/efyu_he6z.css';
import '../../css/e/eh87sfbgf.css';
import '../../css/j/ji3e0jf0f.css';
import '../../css/v/vo7vwbblf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="efyu_he6z"/><path class="eh87sfbgf wm-a"/><path class="ji3e0jf0f wm-k"/><path class="vo7vwbblf wm-a"/></g>`,
		"fallback": "withicons:ham-sketch",
	});
}

export default Component;
