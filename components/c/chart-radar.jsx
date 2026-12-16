import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/n9u3b0b-y.css';
import '../../css/u/uyvvb6b8h.css';
import '../../css/k/kiqf1ebfe.css';
import '../../css/c/cwpfnpb1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="n9u3b0b-y wm-shadow"/><path class="uyvvb6b8h wm-shadow"/><path class="kiqf1ebfe"/><path class="cwpfnpb1k"/></g>`,
		"fallback": "withicons-brutal:chart-radar",
	});
}

export default Component;
