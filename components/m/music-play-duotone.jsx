import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ua4bwub0m.css';
import '../../css/x/xu5pr_06o.css';
import '../../css/q/qs259nb6u.css';
import '../../css/c/c-6pe8beo.css';
import '../../css/b/ba1ke_-op.css';
import '../../css/v/v2yz8ww8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ua4bwub0m"/><path class="xu5pr_06o"/><path class="qs259nb6u"/><path class="c-6pe8beo"/></g><path class="ba1ke_-op"/><path class="v2yz8ww8g"/></g>`,
		"fallback": "fmicon:music-play-duotone",
	});
}

export default Component;
