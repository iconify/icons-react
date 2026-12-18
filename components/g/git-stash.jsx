import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j15wkkbtj.css';
import '../../css/u/u8u2oywgs.css';
import '../../css/z/zbuci3brz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j15wkkbtj"/><rect class="u8u2oywgs"/><rect class="zbuci3brz"/></g>`,
		"fallback": "nodo:git-stash",
	});
}

export default Component;
