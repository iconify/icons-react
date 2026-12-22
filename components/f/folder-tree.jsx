import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xxrttyboa.css';
import '../../css/j/jprdv0bjj.css';
import '../../css/c/cudqqub8y.css';
import '../../css/c/cpuywd2fi.css';
import '../../css/h/hiju0bblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xxrttyboa"/><path class="jprdv0bjj"/><path class="cudqqub8y"/><path class="cpuywd2fi"/><path class="hiju0bblv"/></g>`,
		"fallback": "matita:folder-tree",
	});
}

export default Component;
