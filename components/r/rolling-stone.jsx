import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tau65vv0w.css';
import '../../css/u/u4za1ptwl.css';
import '../../css/q/q1noqbdow.css';
import '../../css/v/v_eauvt3k.css';

const viewBox = {"width":1000,"height":193.744};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tau65vv0w"/><path class="u4za1ptwl"/><path class="q1noqbdow"/><path class="v_eauvt3k"/>`,
		"fallback": "thesvg-color:rolling-stone",
	});
}

export default Component;
