import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bw11e8pnd.css';
import '../../css/b/bed4-i2ks.css';
import '../../css/x/x08e4sbpw.css';
import '../../css/g/gcwyar70s.css';
import '../../css/s/s7j9dym5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bw11e8pnd"/><path class="bed4-i2ks"/><path class="x08e4sbpw"/><path class="gcwyar70s"/><path class="s7j9dym5b"/></g>`,
		"fallback": "fmicon:cloud-remove-outline",
	});
}

export default Component;
