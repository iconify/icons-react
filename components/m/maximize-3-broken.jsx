import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bns2rl3-g.css';
import '../../css/z/zy3c91bmp.css';
import '../../css/d/d-znj7b9z.css';
import '../../css/z/zfcua5blt.css';
import '../../css/c/cr7xcywzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bns2rl3-g"/><path class="zy3c91bmp"/><path class="d-znj7b9z"/><path class="zfcua5blt"/><path class="cr7xcywzq"/></g>`,
		"fallback": "fmicon:maximize-3-broken",
	});
}

export default Component;
