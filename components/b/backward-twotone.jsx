import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wndar-gzp.css';
import '../../css/k/kj-6x7bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wndar-gzp"/><path class="kj-6x7bif"/></g>`,
		"fallback": "fmicon:backward-twotone",
	});
}

export default Component;
