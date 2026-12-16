import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pqhzlkrmx.css';
import '../../css/y/ynufu420n.css';
import '../../css/m/mwociv_xe.css';
import '../../css/w/w-x3gdboj.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="pqhzlkrmx"/><path class="wm-shine ynufu420n"/><path class="mwociv_xe wm-k"/><path class="w-x3gdboj wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:face-mask",
	});
}

export default Component;
