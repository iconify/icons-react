import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vy88ysbfb.css';
import '../../css/b/bqi0rhk_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vy88ysbfb"/><path class="bqi0rhk_u"/></g>`,
		"fallback": "nodo:drinking-fountain",
	});
}

export default Component;
