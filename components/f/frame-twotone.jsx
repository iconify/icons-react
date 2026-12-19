import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lc41vvbtf.css';
import '../../css/p/puhr7bc9g.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lc41vvbtf"/><path class="puhr7bc9g"/><path class="pxyheqb6v"/></g>`,
		"fallback": "fmicon:frame-twotone",
	});
}

export default Component;
