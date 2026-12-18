import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igilnpftx.css';
import '../../css/w/w0980pd0s.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="igilnpftx"/><path class="w0980pd0s"/><path class="rsrhfac5n"/></g>`,
		"fallback": "biskit:video-off",
	});
}

export default Component;
