import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwi7j5b3g.css';
import '../../css/l/lqsvokllx.css';
import '../../css/f/fj4yxf_0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="pwi7j5b3g"/><circle class="lqsvokllx"/><path class="fj4yxf_0w"/></g>`,
		"fallback": "siunta:tracking",
	});
}

export default Component;
