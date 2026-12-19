import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mi2ev9yqz.css';
import '../../css/t/t7rwmwknx.css';
import '../../css/m/mglveghgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mi2ev9yqz"/><path class="t7rwmwknx"/><path class="mglveghgd"/></g>`,
		"fallback": "fmicon:receipt-2-2",
	});
}

export default Component;
