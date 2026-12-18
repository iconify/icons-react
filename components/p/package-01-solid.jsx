import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwtbesbvl.css';
import '../../css/w/wolz1jbpp.css';
import '../../css/z/z5xsu19jp.css';
import '../../css/o/o08lehbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwtbesbvl"/><path class="wolz1jbpp"/><path class="z5xsu19jp"/><path class="o08lehbgq"/>`,
		"fallback": "pikaicons:package-01-solid",
	});
}

export default Component;
