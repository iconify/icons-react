import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kirombb-v.css';
import '../../css/r/r0wc2egha.css';
import '../../css/h/hhvqs8szk.css';
import '../../css/u/ukmdnll_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kirombb-v"/><path class="r0wc2egha"/><path class="hhvqs8szk"/><path class="ukmdnll_g"/></g>`,
		"fallback": "biskit:backward-10-seconds",
	});
}

export default Component;
