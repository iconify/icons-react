import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypsahyb5d.css';
import '../../css/k/kz2x5ghpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ypsahyb5d"/><path class="kz2x5ghpf"/></g>`,
		"fallback": "biskit:hand-pills",
	});
}

export default Component;
