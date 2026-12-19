import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng5lajzoi.css';
import '../../css/g/gkgdm6btz.css';
import '../../css/b/bmn2b7kxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ng5lajzoi"/><path class="gkgdm6btz"/><path class="bmn2b7kxf"/></g>`,
		"fallback": "fmicon:next-broken",
	});
}

export default Component;
