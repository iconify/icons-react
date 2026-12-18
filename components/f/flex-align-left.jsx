import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpvzpbc7k.css';
import '../../css/l/lkk_5tb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zpvzpbc7k"/><path class="lkk_5tb-m"/></g>`,
		"fallback": "biskit:flex-align-left",
	});
}

export default Component;
