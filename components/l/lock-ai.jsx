import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eqp7fzbhw.css';
import '../../css/u/uw6indbog.css';
import '../../css/k/k0efskboj.css';
import '../../css/o/om-q91b0a.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eqp7fzbhw"/><path class="uw6indbog"/><path class="k0efskboj"/><path class="om-q91b0a"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:lock-ai",
	});
}

export default Component;
