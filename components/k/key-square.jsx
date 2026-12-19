import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/q/qmv9e3ktr.css';
import '../../css/k/ko5t2mbml.css';
import '../../css/i/ip5nmrboy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="qmv9e3ktr"/><path class="ko5t2mbml"/><path class="ip5nmrboy"/></g>`,
		"fallback": "fmicon:key-square",
	});
}

export default Component;
