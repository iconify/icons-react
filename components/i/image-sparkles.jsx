import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xdb0pl6uy.css';
import '../../css/a/a7ian1blj.css';
import '../../css/c/cjeufchxw.css';
import '../../css/q/q3xh5nbyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xdb0pl6uy"/><path class="a7ian1blj"/><path class="cjeufchxw"/><path class="q3xh5nbyt"/></g>`,
		"fallback": "kubai-line:image-sparkles",
	});
}

export default Component;
