import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/w/wif9gni-e.css';
import '../../css/q/q_2frebqs.css';
import '../../css/b/bhemx25eo.css';
import '../../css/g/gvvhyqbwu.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="wif9gni-e"/><path class="q_2frebqs"/></g><path class="bhemx25eo"/><path transform="matrix(.8539 0 0 .9434 98.4 -2.8)" class="gvvhyqbwu"/>`,
		"fallback": "flag:lb-4x3",
	});
}

export default Component;
