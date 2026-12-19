import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrwoe0byy.css';
import '../../css/b/bzrukg7xz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lrwoe0byy"/><path class="bzrukg7xz"/></g>`,
		"fallback": "fmicon:messages-2-broken",
	});
}

export default Component;
