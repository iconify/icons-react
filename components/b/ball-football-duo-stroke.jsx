import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ueu_ygbzh.css';
import '../../css/w/wfgtpebiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ueu_ygbzh"/><path class="wfgtpebiq"/>`,
		"fallback": "pikaicons:ball-football-duo-stroke",
	});
}

export default Component;
