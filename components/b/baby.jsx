import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/f/fj4ytua7x.css';
import '../../css/f/f3k8bo5nv.css';
import '../../css/s/shua_-taw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xxuwh5b6a"/><path class="fj4ytua7x"/><path class="f3k8bo5nv"/><path class="shua_-taw"/></g>`,
		"fallback": "kubai-line:baby",
	});
}

export default Component;
