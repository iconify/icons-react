import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nsznuqthu.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/j/j213wmqid.css';
import '../../css/t/twn52sbyv.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nsznuqthu"/><path class="iej2f4b_j"/><path class="j213wmqid"/><path class="twn52sbyv"/><path class="m5izxujgs"/></g>`,
		"fallback": "fmicon:language-square-broken",
	});
}

export default Component;
