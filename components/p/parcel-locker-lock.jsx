import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7n-ycbdc.css';
import '../../css/h/h3-dbacdg.css';
import '../../css/f/f6zj65u1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b7n-ycbdc"/><rect class="h3-dbacdg"/><path class="f6zj65u1o"/></g>`,
		"fallback": "siunta:parcel-locker-lock",
	});
}

export default Component;
