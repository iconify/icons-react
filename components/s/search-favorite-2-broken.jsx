import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lut5y628a.css';
import '../../css/e/ervjfekub.css';
import '../../css/g/gj5j6cbpo.css';
import '../../css/j/j42-atn4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lut5y628a"/><path class="ervjfekub"/><path class="gj5j6cbpo"/><path class="j42-atn4l"/></g>`,
		"fallback": "fmicon:search-favorite-2-broken",
	});
}

export default Component;
