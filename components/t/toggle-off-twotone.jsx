import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kg6xg9byq.css';
import '../../css/c/cna48gb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kg6xg9byq"/><path class="cna48gb8h"/></g>`,
		"fallback": "fmicon:toggle-off-twotone",
	});
}

export default Component;
