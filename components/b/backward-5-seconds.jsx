import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pekwdgs4p.css';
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
		"content": `<g class="hntgybcog"><path class="pekwdgs4p"/><path class="hhvqs8szk"/><path class="ukmdnll_g"/></g>`,
		"fallback": "biskit:backward-5-seconds",
	});
}

export default Component;
