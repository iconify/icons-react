import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2ye5ul8a.css';
import '../../css/a/ac9xkrbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2ye5ul8a"/><path class="ac9xkrbof"/></g>`,
		"fallback": "biskit:watchlist-check",
	});
}

export default Component;
