import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ee4z8vbyu.css';
import '../../css/k/ktcrl9b6v.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/i/i3k827btx.css';
import '../../css/g/gwywyia4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ee4z8vbyu wm-deco"/><path class="ktcrl9b6v wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="i3k827btx wm-k"/><path class="gwywyia4e wm-a"/></g>`,
		"fallback": "withicons:tram-front-blueprint",
	});
}

export default Component;
