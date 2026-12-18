import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngscdw6ji.css';
import '../../css/n/n2blw13hs.css';
import '../../css/v/vtm4_ibzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ngscdw6ji"/><path class="n2blw13hs"/><path class="vtm4_ibzg"/></g>`,
		"fallback": "biskit:user-check",
	});
}

export default Component;
