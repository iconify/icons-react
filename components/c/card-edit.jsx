import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkaoz-ewz.css';
import '../../css/u/u5klh4kof.css';
import '../../css/a/a81z1x15j.css';
import '../../css/m/m4uzoyrvc.css';
import '../../css/t/t_7jlgbor.css';
import '../../css/o/ockxrve2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jkaoz-ewz"/><path class="u5klh4kof"/><path class="a81z1x15j"/><path class="m4uzoyrvc"/><path class="t_7jlgbor"/><path class="ockxrve2a"/></g>`,
		"fallback": "fmicon:card-edit",
	});
}

export default Component;
