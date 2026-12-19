import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/txebiqbmg.css';
import '../../css/v/vrkprexhg.css';
import '../../css/i/i2tevbbee.css';
import '../../css/d/dl4fvezgy.css';
import '../../css/y/y89skv-el.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="txebiqbmg"/><path class="vrkprexhg"/><path class="i2tevbbee"/><path class="dl4fvezgy"/><path class="y89skv-el"/></g>`,
		"fallback": "fmicon:messages-4",
	});
}

export default Component;
