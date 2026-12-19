import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g56tfebny.css';
import '../../css/q/qhhzdqb4g.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g56tfebny"/><path class="qhhzdqb4g"/><path class="nlfqqub6j"/></g>`,
		"fallback": "fmicon:wallet",
	});
}

export default Component;
