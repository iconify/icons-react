import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zrgj6oben.css';
import '../../css/n/npdtblb2y.css';
import '../../css/f/f0eyzikgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-deco zrgj6oben"/><path class="npdtblb2y wm-deco"/><path class="f0eyzikgv wm-deco"/></g>`,
		"fallback": "withicons-skeuo:signal-zero",
	});
}

export default Component;
