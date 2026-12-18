import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vy3atib9l.css';
import '../../css/f/fevr51bap.css';
import '../../css/e/eqp7fzbhw.css';
import '../../css/u/uw6indbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vy3atib9l"/><path class="fevr51bap"/><path class="eqp7fzbhw"/><path class="uw6indbog"/></g>`,
		"fallback": "biskit:unlock",
	});
}

export default Component;
