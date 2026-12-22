import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mxm5xdbkb.css';
import '../../css/d/dfhb8ebdt.css';
import '../../css/o/okdo0se-q.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mxm5xdbkb"/><path class="dfhb8ebdt"/><path class="okdo0se-q"/>`,
		"fallback": "devicon:longhorn",
	});
}

export default Component;
