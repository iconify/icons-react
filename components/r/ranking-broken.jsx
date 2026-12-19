import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ny4ybqbzc.css';
import '../../css/j/jljx_1btf.css';
import '../../css/a/ahoy17bma.css';
import '../../css/u/uhjzkac9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ny4ybqbzc"/><path class="jljx_1btf"/><path class="ahoy17bma"/><path class="uhjzkac9z"/></g>`,
		"fallback": "fmicon:ranking-broken",
	});
}

export default Component;
