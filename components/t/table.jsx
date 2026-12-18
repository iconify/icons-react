import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/enkhqobha.css';
import '../../css/m/mzxol-ozf.css';
import '../../css/l/lkk_5tb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="enkhqobha"/><path class="mzxol-ozf"/><path class="lkk_5tb-m"/></g>`,
		"fallback": "biskit:table",
	});
}

export default Component;
