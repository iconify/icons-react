import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tubkl9uxn.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/i/idqtwkbek.css';
import '../../css/l/le15wnbix.css';
import '../../css/o/o-gpkmb6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tubkl9uxn"/><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="idqtwkbek"/><path class="le15wnbix"/><path class="o-gpkmb6m"/></g>`,
		"fallback": "fmicon:money-remove-outline",
	});
}

export default Component;
