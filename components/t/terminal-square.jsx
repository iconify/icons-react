import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rnzrkhbzk.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/f/fj17ykbet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rnzrkhbzk"/><path class="sul8xtbfm"/><path class="fj17ykbet"/></g>`,
		"fallback": "biskit:terminal-square",
	});
}

export default Component;
