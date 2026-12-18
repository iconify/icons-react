import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e1-19dwfx.css';
import '../../css/z/zpxokybjy.css';
import '../../css/b/brviun6zy.css';
import '../../css/u/uhoa42i6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e1-19dwfx"/><path class="zpxokybjy"/><path class="brviun6zy"/><path class="uhoa42i6r"/></g>`,
		"fallback": "kubai-line:door-open",
	});
}

export default Component;
