import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cdursmfte.css';
import '../../css/x/xyersqz7s.css';
import '../../css/k/kep7g1bxv.css';
import '../../css/t/tpoqxpbxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cdursmfte"/><path class="wm-shine xyersqz7s"/><path class="kep7g1bxv wm-k"/><path class="tpoqxpbxy wm-a"/></g>`,
		"fallback": "withicons-kawaii:lungs",
	});
}

export default Component;
