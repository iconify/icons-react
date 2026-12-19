import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhpebtbbb.css';
import '../../css/x/xfju7r44k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dhpebtbbb"/><path class="xfju7r44k"/></g>`,
		"fallback": "fmicon:toggle-on-circle",
	});
}

export default Component;
