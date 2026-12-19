import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/muu0tgb5d.css';
import '../../css/c/c-_xcltsu.css';
import '../../css/b/byok7ebmp.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="muu0tgb5d"/><path class="c-_xcltsu"/><path class="byok7ebmp"/><path class="d-r9l4d2j"/></g>`,
		"fallback": "fmicon:autonio-niox-broken",
	});
}

export default Component;
