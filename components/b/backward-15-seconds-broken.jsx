import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tk4h36tad.css';
import '../../css/p/pbttw0y_d.css';
import '../../css/y/ynlhcrf0k.css';
import '../../css/a/a7hpe1byj.css';
import '../../css/f/ftae9kbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tk4h36tad"/><path class="pbttw0y_d"/><path class="ynlhcrf0k"/><path class="a7hpe1byj"/><path class="ftae9kbgg"/></g>`,
		"fallback": "fmicon:backward-15-seconds-broken",
	});
}

export default Component;
