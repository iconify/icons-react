import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/ytodlyy0n.css';
import '../../css/t/tygxybc2t.css';
import '../../css/n/no0e5sdlx.css';
import '../../css/r/r-pzxab-o.css';
import '../../css/y/y8w8v-bmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ytodlyy0n"/><path class="tygxybc2t"/><path class="no0e5sdlx"/><path class="r-pzxab-o"/><path class="y8w8v-bmo"/></g>`,
		"fallback": "biskit:book-open",
	});
}

export default Component;
