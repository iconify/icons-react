import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtam5m1ob.css';
import '../../css/d/dwcqr0xln.css';
import '../../css/z/z6doxxbsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qtam5m1ob"/><path class="dwcqr0xln"/><path class="z6doxxbsx"/></g>`,
		"fallback": "biskit:logout",
	});
}

export default Component;
