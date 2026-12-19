import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ko_cc-yyr.css';
import '../../css/v/vkdf-llgq.css';
import '../../css/b/ba6nalbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ko_cc-yyr"/><path class="vkdf-llgq"/><path class="ba6nalbkz"/></g>`,
		"fallback": "fmicon:text-twotone",
	});
}

export default Component;
