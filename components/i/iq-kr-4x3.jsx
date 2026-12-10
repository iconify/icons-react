import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/d/djwgv3hmn.css';
import '../../css/s/shq7febsc.css';
import '../../css/b/b-t2xgqwt.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="djwgv3hmn"/><path class="shq7febsc"/><path class="b-t2xgqwt"/>`,
		"fallback": "flag:iq-kr-4x3",
	});
}

export default Component;
