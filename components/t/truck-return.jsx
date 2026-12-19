import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jj-499b3r.css';
import '../../css/j/jr664ob2o.css';
import '../../css/r/rh208ecbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jj-499b3r"/><circle class="jr664ob2o"/><circle class="rh208ecbd"/></g>`,
		"fallback": "siunta:truck-return",
	});
}

export default Component;
