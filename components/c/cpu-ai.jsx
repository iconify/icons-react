import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vezda-xuj.css';
import '../../css/z/z9az_vl7t.css';
import '../../css/f/f_fr793uq.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vezda-xuj"/><path class="z9az_vl7t"/><path class="f_fr793uq"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:cpu-ai",
	});
}

export default Component;
