import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kki-j1gzc.css';
import '../../css/o/o61uq23jp.css';
import '../../css/z/zd9g_rzxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kki-j1gzc"/><path class="o61uq23jp"/><path class="zd9g_rzxp"/></g>`,
		"fallback": "biskit:clipboard-search",
	});
}

export default Component;
