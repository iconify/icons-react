import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/ka8tilbny.css';
import '../../css/p/pw0tndons.css';
import '../../css/c/cub5sh0gq.css';
import '../../css/z/za1ls9bwn.css';
import '../../css/p/pmwb1cr0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ka8tilbny"/><path class="pw0tndons"/><path class="cub5sh0gq"/><path class="za1ls9bwn"/><path class="pmwb1cr0n"/></g>`,
		"fallback": "matita:calendar-clock",
	});
}

export default Component;
