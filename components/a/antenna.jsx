import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oy-p5xbgj.css';
import '../../css/a/ak4wbei9h.css';
import '../../css/w/w-n9cmikt.css';
import '../../css/q/qkb1s_6zx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oy-p5xbgj"/><path class="ak4wbei9h"/><path class="w-n9cmikt"/><path class="qkb1s_6zx"/></g>`,
		"fallback": "kubai-line:antenna",
	});
}

export default Component;
