import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zaliobbbj.css';
import '../../css/p/p7fc7_n6y.css';
import '../../css/e/e5h9d4bmb.css';
import '../../css/k/k3gmfcw9m.css';
import '../../css/m/m2kbb-rfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow zaliobbbj"/><path class="p7fc7_n6y wm-shadow"/><path class="e5h9d4bmb"/><path class="k3gmfcw9m"/><path class="m2kbb-rfq"/></g>`,
		"fallback": "withicons-brutal:cake",
	});
}

export default Component;
