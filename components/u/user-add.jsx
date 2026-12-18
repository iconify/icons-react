import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngscdw6ji.css';
import '../../css/t/t_o8fcc0s.css';
import '../../css/t/tkcqj95dn.css';
import '../../css/z/z9bselbro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ngscdw6ji"/><path class="t_o8fcc0s"/><path class="tkcqj95dn"/><path class="z9bselbro"/></g>`,
		"fallback": "biskit:user-add",
	});
}

export default Component;
