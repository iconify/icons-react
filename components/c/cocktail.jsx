import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_seybbcn.css';
import '../../css/z/zmbzk53jv.css';
import '../../css/e/e6zqdny_f.css';
import '../../css/f/f764yibij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q_seybbcn"/><path class="zmbzk53jv"/><path class="e6zqdny_f"/><path class="f764yibij"/></g>`,
		"fallback": "biskit:cocktail",
	});
}

export default Component;
