import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/o/osfpkcccf.css';
import '../../css/u/u27d8f24v.css';
import '../../css/y/y04ly7bcz.css';
import '../../css/t/tl9ot-bao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="osfpkcccf"/><path class="u27d8f24v"/><path class="y04ly7bcz"/><path class="tl9ot-bao"/></g>`,
		"fallback": "biskit:sort-vertical-square",
	});
}

export default Component;
