import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/buje1z3at.css';
import '../../css/i/io9h_tbyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="buje1z3at"/><path class="io9h_tbyd"/></g>`,
		"fallback": "biskit:close-large",
	});
}

export default Component;
