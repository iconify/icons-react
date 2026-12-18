import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/m/mrol3lfjm.css';
import '../../css/h/hpwnb0bhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="mrol3lfjm"/><path class="hpwnb0bhu"/></g>`,
		"fallback": "biskit:code-2",
	});
}

export default Component;
