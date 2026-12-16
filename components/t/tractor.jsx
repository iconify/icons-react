import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ab4pbsoyg.css';
import '../../css/o/oxsceob6m.css';
import '../../css/k/kz6myjbhg.css';
import '../../css/p/pdccbgnlm.css';
import '../../css/k/k561-_tvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ab4pbsoyg wm-k"/><path class="oxsceob6m wm-k"/><path class="kz6myjbhg wm-k"/><path class="pdccbgnlm wm-k"/><path class="k561-_tvh wm-k"/>`,
		"fallback": "withicons-bauhaus:tractor",
	});
}

export default Component;
