import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/s92ilxqbh.css';
import '../../css/g/gen9sqbgt.css';
import '../../css/y/yf5o0kbtr.css';
import '../../css/k/kttgb7bkk.css';
import '../../css/v/vml5rcbme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="s92ilxqbh wm-shadow"/><path class="gen9sqbgt wm-shadow"/><path class="yf5o0kbtr"/><path class="kttgb7bkk"/><path class="vml5rcbme wm-s"/></g>`,
		"fallback": "withicons-brutal:screen-share-off",
	});
}

export default Component;
