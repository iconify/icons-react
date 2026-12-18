import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k26e5j8dd.css';
import '../../css/s/svizcccyj.css';
import '../../css/z/z12g4nj-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k26e5j8dd"/><path class="svizcccyj"/><path class="z12g4nj-r"/></g>`,
		"fallback": "biskit:align-right",
	});
}

export default Component;
