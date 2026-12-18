import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c1iwj7bfe.css';
import '../../css/f/f_i_85b3x.css';
import '../../css/o/o8jihwb_j.css';
import '../../css/h/hdg8c-b6t.css';
import '../../css/w/wra91gbzl.css';
import '../../css/n/nx-c3v3lv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c1iwj7bfe"/><path class="f_i_85b3x"/><path class="o8jihwb_j"/><path class="hdg8c-b6t"/><path class="wra91gbzl"/><path class="nx-c3v3lv"/>`,
		"fallback": "pikaicons:train-duo-stroke",
	});
}

export default Component;
