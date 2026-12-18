import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jinjv2aka.css';
import '../../css/s/shus5ubbj.css';
import '../../css/v/vpb63ob7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jinjv2aka"/><path class="shus5ubbj"/><path class="vpb63ob7o"/></g>`,
		"fallback": "biskit:import-circle",
	});
}

export default Component;
