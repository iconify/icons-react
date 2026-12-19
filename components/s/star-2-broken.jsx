import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtgxm9b3d.css';
import '../../css/j/j8ie-qoaa.css';
import '../../css/h/h25x8lbnv.css';
import '../../css/i/i0b6uibpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vtgxm9b3d"/><path class="j8ie-qoaa"/><path class="h25x8lbnv"/><path class="i0b6uibpu"/></g>`,
		"fallback": "fmicon:star-2-broken",
	});
}

export default Component;
