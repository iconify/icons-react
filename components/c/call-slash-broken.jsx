import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b044ydf1f.css';
import '../../css/c/css7zz0of.css';
import '../../css/y/y3t2-_b6m.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b044ydf1f"/><path class="css7zz0of"/><path class="y3t2-_b6m"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:call-slash-broken",
	});
}

export default Component;
