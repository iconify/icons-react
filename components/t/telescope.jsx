import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xoq8__s1h.css';
import '../../css/s/scxy20b-u.css';
import '../../css/b/by3kdhbvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xoq8__s1h"/><path class="scxy20b-u"/><path class="by3kdhbvn"/></g>`,
		"fallback": "kubai-line:telescope",
	});
}

export default Component;
