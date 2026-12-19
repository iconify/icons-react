import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ko_cc-yyr.css';
import '../../css/w/wh3bfzbmn.css';
import '../../css/g/gz6e5vbuc.css';
import '../../css/b/ba6nalbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ko_cc-yyr"/><path class="wh3bfzbmn"/><path class="gz6e5vbuc"/><path class="ba6nalbkz"/></g>`,
		"fallback": "fmicon:text-broken",
	});
}

export default Component;
