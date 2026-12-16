import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/d4i6gyb8y.css';
import '../../css/d/d-6oy8q3x.css';
import '../../css/o/oa2epwsnu.css';
import '../../css/m/m7qampo_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="d4i6gyb8y wm-shadow"/><path class="d-6oy8q3x wm-shadow"/><path class="oa2epwsnu"/><path class="m7qampo_m"/></g>`,
		"fallback": "withicons-brutal:fish",
	});
}

export default Component;
