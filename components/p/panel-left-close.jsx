import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/yqvxjgb1d.css';
import '../../css/p/pzibpzy-h.css';
import '../../css/i/igxu_ibof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="yqvxjgb1d"/><path class="pzibpzy-h"/><path class="igxu_ibof"/></g>`,
		"fallback": "matita:panel-left-close",
	});
}

export default Component;
