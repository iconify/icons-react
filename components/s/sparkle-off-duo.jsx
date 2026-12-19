import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kt9w2ci5j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fpy888b7f.css';
import '../../css/q/qjzyurbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kt9w2ci5j secondary"/><g class="dt0cm9dhy primary"><path class="fpy888b7f"/><path class="qjzyurbpi"/></g>`,
		"fallback": "iconaut:sparkle-off-duo",
	});
}

export default Component;
