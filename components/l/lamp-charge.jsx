import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sy5vvlbuu.css';
import '../../css/z/zpqjvyjjs.css';
import '../../css/q/qkrtrqibz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sy5vvlbuu"/><path class="zpqjvyjjs"/><path class="qkrtrqibz"/></g>`,
		"fallback": "fmicon:lamp-charge",
	});
}

export default Component;
