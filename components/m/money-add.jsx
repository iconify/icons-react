import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wb77c8bcy.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/s/smrqubc4e.css';
import '../../css/j/jnz6l3b_w.css';
import '../../css/t/tnd3_wlez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wb77c8bcy"/><path class="h7wqe9wcf"/><path class="smrqubc4e"/><path class="jnz6l3b_w"/><path class="tnd3_wlez"/></g>`,
		"fallback": "biskit:money-add",
	});
}

export default Component;
