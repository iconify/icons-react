import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l315rgbbc.css';
import '../../css/m/m9ozpjbcc.css';
import '../../css/o/ojr6iklsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l315rgbbc"/><path class="m9ozpjbcc"/><path class="ojr6iklsz"/></g>`,
		"fallback": "fmicon:settings-broken",
	});
}

export default Component;
