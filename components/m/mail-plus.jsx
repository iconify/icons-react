import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/voetdcbum.css';
import '../../css/j/j6yya0dps.css';
import '../../css/u/uypms9b8g.css';
import '../../css/w/wcf2ve5ih.css';
import '../../css/i/iii4vc1rw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="voetdcbum"/><path class="j6yya0dps"/><path class="uypms9b8g"/><path class="wcf2ve5ih"/><path class="iii4vc1rw"/></g>`,
		"fallback": "matita:mail-plus",
	});
}

export default Component;
