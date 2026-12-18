import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e-iryh9cj.css';
import '../../css/c/cwzpbzb4n.css';
import '../../css/a/asyzpybaf.css';
import '../../css/c/c1fibs6ay.css';
import '../../css/u/uh-lmo2ww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e-iryh9cj"/><path class="cwzpbzb4n"/><path class="asyzpybaf"/><path class="c1fibs6ay"/><path class="uh-lmo2ww"/></g>`,
		"fallback": "biskit:wallet-remove",
	});
}

export default Component;
