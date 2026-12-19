import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ko_cc-yyr.css';
import '../../css/j/jo6o8xxxw.css';
import '../../css/b/ba6nalbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ko_cc-yyr"/><path class="jo6o8xxxw"/><path class="ba6nalbkz"/></g>`,
		"fallback": "fmicon:text",
	});
}

export default Component;
