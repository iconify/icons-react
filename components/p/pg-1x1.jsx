import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ma8j-bczz.css';
import '../../css/s/seax8p41b.css';
import '../../css/j/j4sivshkx.css';
import '../../css/s/s46teyb5y.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ma8j-bczz"/><path class="seax8p41b"/><path class="j4sivshkx"/><path class="s46teyb5y"/>`,
		"fallback": "flag:pg-1x1",
	});
}

export default Component;
