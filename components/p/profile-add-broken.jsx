import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hyf70nbdk.css';
import '../../css/j/j4xod9b6y.css';
import '../../css/n/nowwtabic.css';
import '../../css/i/iyiyueukn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hyf70nbdk"/><path class="j4xod9b6y"/><path class="nowwtabic"/><path class="iyiyueukn"/></g>`,
		"fallback": "fmicon:profile-add-broken",
	});
}

export default Component;
