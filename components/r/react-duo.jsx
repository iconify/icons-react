import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsz5igane.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b_6yf9bke.css';
import '../../css/y/ypqotqfuz.css';
import '../../css/h/h5gz6jbcm.css';
import '../../css/v/v3ocqybxk.css';
import '../../css/z/zrlh-6b7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsz5igane secondary"/><g class="dt0cm9dhy primary"><path class="b_6yf9bke"/><path class="ypqotqfuz"/><path class="h5gz6jbcm"/><path class="v3ocqybxk"/><path class="zrlh-6b7n"/></g>`,
		"fallback": "iconaut:react-duo",
	});
}

export default Component;
