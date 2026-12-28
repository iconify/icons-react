import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/px05s2u1e.css';
import '../../css/k/kwsgq0bdo.css';
import '../../css/u/uz128obof.css';
import '../../css/q/qo29cqbay.css';
import '../../css/g/g3mrbhw6u.css';
import '../../css/v/v0v2prbbw.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="px05s2u1e"/><path class="kwsgq0bdo"/><path class="uz128obof"/><path class="qo29cqbay"/><path class="g3mrbhw6u"/><path class="v0v2prbbw"/>`,
		"fallback": "flag:za-4x3",
	});
}

export default Component;
