import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ma8j-bczz.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/w/w1a9skbdu.css';
import '../../css/l/le4_ebbzx.css';
import '../../css/p/plahtoban.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ma8j-bczz"/><path class="f8yvg6fch"/><path class="w1a9skbdu"/><path class="le4_ebbzx"/><path class="plahtoban"/>`,
		"fallback": "flag:jo-1x1",
	});
}

export default Component;
