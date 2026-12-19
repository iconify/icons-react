import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7n-ycbdc.css';
import '../../css/g/gieq1vblw.css';
import '../../css/c/c-bljbcuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b7n-ycbdc"/><circle class="gieq1vblw"/><path class="c-bljbcuz"/></g>`,
		"fallback": "siunta:parcel-locker-search",
	});
}

export default Component;
