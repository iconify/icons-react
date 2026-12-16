import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rlek075ua.css';
import '../../css/r/rvb0jbbrv.css';
import '../../css/c/c6cbouopr.css';
import '../../css/t/ta7k5cbip.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="rlek075ua"/><path class="rvb0jbbrv wm-shine"/><path class="c6cbouopr wm-k"/><path class="ta7k5cbip wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:violin",
	});
}

export default Component;
