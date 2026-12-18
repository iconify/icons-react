import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixaujwbfs.css';
import '../../css/y/ywwv3_qfs.css';
import '../../css/a/ac9xkrbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ixaujwbfs"/><path class="ywwv3_qfs"/><path class="ac9xkrbof"/></g>`,
		"fallback": "biskit:watchlist-add",
	});
}

export default Component;
