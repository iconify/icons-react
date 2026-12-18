import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpriekopo.css';
import '../../css/r/rkcu51avj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lpriekopo"/><path class="rkcu51avj"/></g>`,
		"fallback": "biskit:user-speak",
	});
}

export default Component;
