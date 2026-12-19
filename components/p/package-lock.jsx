import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbmipm97t.css';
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
		"content": `<g class="hntgybcog"><path class="qbmipm97t"/><rect class="h3-dbacdg"/><path class="f6zj65u1o"/></g>`,
		"fallback": "siunta:package-lock",
	});
}

export default Component;
