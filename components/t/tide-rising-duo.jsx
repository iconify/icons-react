import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ufr8g4i6j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjjclqeyt.css';
import '../../css/c/cyu6bpbvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary ufr8g4i6j"/><g class="dt0cm9dhy primary"><path class="gjjclqeyt"/><path class="cyu6bpbvj"/></g>`,
		"fallback": "iconaut:tide-rising-duo",
	});
}

export default Component;
