import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbvrnsb2f.css';
import '../../css/z/zcg6b8__p.css';
import '../../css/j/jfqlykbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tbvrnsb2f"/><path class="zcg6b8__p"/><path class="jfqlykbcn"/></g>`,
		"fallback": "fmicon:like-broken",
	});
}

export default Component;
