import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u285m3b2u.css';
import '../../css/n/nec5kqbhb.css';
import '../../css/o/o06vi21ma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u285m3b2u"/><path class="nec5kqbhb"/><path class="o06vi21ma"/></g>`,
		"fallback": "biskit:rupee",
	});
}

export default Component;
