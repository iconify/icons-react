import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/htup0e7jo.css';
import '../../css/k/k_8155bdh.css';
import '../../css/j/j3m7rrvys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="htup0e7jo"/><path class="k_8155bdh"/><path class="j3m7rrvys"/></g>`,
		"fallback": "kubai-line:divide",
	});
}

export default Component;
