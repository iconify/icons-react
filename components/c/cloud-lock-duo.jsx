import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b3fv-6uco.css';
import '../../css/x/xpw-f7bao.css';
import '../../css/y/yz8id7znw.css';
import '../../css/x/xv2ubnbql.css';
import '../../css/g/gnddulbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b3fv-6uco"/><path class="wm-s xpw-f7bao"/><path class="wm-s yz8id7znw"/><path class="xv2ubnbql"/><path class="gnddulbum wm-a"/></g>`,
		"fallback": "withicons:cloud-lock-duo",
	});
}

export default Component;
