import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xv2ubnbql.css';
import '../../css/g/gnddulbum.css';
import '../../css/y/yz8id7znw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xv2ubnbql"/><path class="gnddulbum wm-a"/><path class="wm-s yz8id7znw"/></g>`,
		"fallback": "withicons:cloud-lock",
	});
}

export default Component;
