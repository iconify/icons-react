import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt0mtjbtc.css';
import '../../css/d/dnz45mmtj.css';
import '../../css/b/bnlrkh8tu.css';
import '../../css/s/s8uosgbvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mt0mtjbtc"/><path class="dnz45mmtj"/><path class="bnlrkh8tu"/><path class="s8uosgbvs"/></g>`,
		"fallback": "biskit:joystick",
	});
}

export default Component;
