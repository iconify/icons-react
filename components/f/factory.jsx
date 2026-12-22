import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/z2majdujm.css';
import '../../css/d/d3ldajd_f.css';
import '../../css/m/mft0-7b1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="z2majdujm"/><path class="d3ldajd_f"/><path class="mft0-7b1k"/></g>`,
		"fallback": "matita:factory",
	});
}

export default Component;
