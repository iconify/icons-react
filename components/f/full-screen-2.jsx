import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e1vdylbah.css';
import '../../css/y/y96vk9lhn.css';
import '../../css/f/fq6jgdccl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e1vdylbah"/><path class="y96vk9lhn"/><path class="fq6jgdccl"/></g>`,
		"fallback": "biskit:full-screen-2",
	});
}

export default Component;
