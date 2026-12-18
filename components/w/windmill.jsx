import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y15lf_2vw.css';
import '../../css/y/yp9ci1cal.css';
import '../../css/y/yrrh9z9_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y15lf_2vw"/><circle class="yp9ci1cal"/><path class="yrrh9z9_u"/></g>`,
		"fallback": "nodo:windmill",
	});
}

export default Component;
