import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixaujwbfs.css';
import '../../css/a/ac9xkrbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ixaujwbfs"/><path class="ac9xkrbof"/></g>`,
		"fallback": "biskit:watchlist-minus",
	});
}

export default Component;
