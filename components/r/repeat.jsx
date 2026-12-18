import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-ppm8buf.css';
import '../../css/p/pcyqgwbzx.css';
import '../../css/y/ymvh88b-n.css';
import '../../css/f/f1i3o2bfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t-ppm8buf"/><path class="pcyqgwbzx"/><path class="ymvh88b-n"/><path class="f1i3o2bfu"/></g>`,
		"fallback": "biskit:repeat",
	});
}

export default Component;
