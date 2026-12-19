import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fpp5wsmaj.css';
import '../../css/s/sdki5i2pt.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fpp5wsmaj"/><path class="sdki5i2pt"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:code-twotone",
	});
}

export default Component;
