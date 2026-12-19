import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ieh9_sbrp.css';
import '../../css/z/z9xy-ccne.css';
import '../../css/b/bu23znbcw.css';
import '../../css/y/yuphebb4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ieh9_sbrp"/><path class="z9xy-ccne"/><path class="bu23znbcw"/><path class="yuphebb4n"/></g>`,
		"fallback": "fmicon:slider-broken",
	});
}

export default Component;
